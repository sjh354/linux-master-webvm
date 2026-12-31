// CheerpX never retries a failed disk chunk and hangs forever, so failed or stuck chunk requests are retried here.
const CHUNK_RETRY_DELAYS_MS = [500, 1000, 2000, 4000, 8000];
const CHUNK_IDLE_TIMEOUT_MS = 15000;

async function fetchWholeChunk(request) {
	const controller = new AbortController();
	let timer;
	const resetTimer = () => {
		clearTimeout(timer);
		timer = setTimeout(() => controller.abort(), CHUNK_IDLE_TIMEOUT_MS);
	};
	try {
		resetTimer();
		const r = await fetch(request, { signal: controller.signal });
		if (!r.body)
			return r;
		// Read the whole chunk (128 KiB), so that an interrupted download fails here and can be retried.
		const parts = [];
		const reader = r.body.getReader();
		while (true) {
			resetTimer();
			const { done, value } = await reader.read();
			if (done)
				break;
			parts.push(value);
		}
		return new Response(new Blob(parts), { headers: r.headers, status: r.status, statusText: r.statusText });
	}
	finally {
		clearTimeout(timer);
	}
}

async function fetchChunk(request) {
	for (const delay of CHUNK_RETRY_DELAYS_MS) {
		try {
			const r = await fetchWholeChunk(request);
			if (r.status !== 429 && r.status < 500)
				return r;
		}
		catch (e) {
			console.log("Retrying disk chunk:", request.url, e);
		}
		await new Promise(resolve => setTimeout(resolve, delay));
	}
	return fetchWholeChunk(request);
}

async function handleFetch(request) {
	// Perform the original fetch request and store the result in order to modify the response.
	try {
		var r = await (/\.ext2\.c[0-9a-f]+\.txt$/.test(new URL(request.url).pathname) ? fetchChunk(request) : fetch(request));
	}
	catch (e) {
		console.error(e)
	}
	if (r.status === 0) {
		return r;
	}
	// We add headers to the original response its headers, in order to enable cross-origin-isolation. And make it independent of the server config.
	const newHeaders = new Headers(r.headers);
	// COEP & COOP for cross-origin-isolation.
	newHeaders.set("Cross-Origin-Embedder-Policy", "require-corp");
	newHeaders.set("Cross-Origin-Opener-Policy", "same-origin");
	newHeaders.set("Cross-Origin-Resource-Policy", "cross-origin");
	/**
	 * This workaround is necessary due to a limitation of CheerpOS, which relies on the response URL being set to the resolved URL.
	 * When constructing a new response object, the URL is not set by the Response() constructor and the serviceworker respondwith() method will set the url to event.request.url in case of an empty string.
	 * To address this, we set the location URL to the resolved response URL and set the status code to 301 in the new Response object.
	 * This causes the request to bounce back to the serviceworker from Cheerpos, with the event.request.url now set to the resolved URL, which allows the respondWith method to properly set the response URL in our new response.
	 * https://developer.mozilla.org/en-US/docs/Web/API/FetchEvent/respondWith.
	*/
	if (r.redirected === true)
		newHeaders.set("location", r.url);
	// In case of a redirection, we set the status to 301, and body to null, in order to not transfer too much data needlessly
	const moddedResponse = new Response(r.redirected === true ? null : r.body, {
		headers: newHeaders,
		status: r.redirected === true ? 301 : r.status,
		statusText: r.statusText,
	});
	return moddedResponse;
}

function serviceWorkerInit() {
	// Init the service worker.
	self.addEventListener("install", () => self.skipWaiting());
	self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
	// Listen for fetch requests and call handleFetch function.
	self.addEventListener("fetch", function (e) {
		try {
			e.respondWith(handleFetch(e.request));
		} catch (err) {
			console.log("Serviceworker NetworkError:" + err);
		}
	});
}

async function doRegister() {
	try {
		const registration = await navigator.serviceWorker.register(window.document.currentScript.src);
		console.log("Service Worker registered", registration.scope);
		// EventListener to make sure that the page gets reloaded when a new serviceworker gets installed.
		// f.e on first access.
		registration.addEventListener("updatefound", () => {
			console.log("Reloading the page to transfer control to the Service Worker.");
			try {
				window.location.reload();
			} catch (err) {
				console.log("Service Worker failed reloading the page. ERROR:" + err);
			};
		});
		// When the registration is active, but it's not controlling the page, we reload the page to have it take control.
		// This f.e occurs when you hard-reload (shift + refresh). https://www.w3.org/TR/service-workers/#navigator-service-worker-controller
		if (registration.active && !navigator.serviceWorker.controller) {
			console.log("Reloading the page to transfer control to the Service Worker.");
			try {
				window.location.reload();
			} catch (err) {
				console.log("Service Worker failed reloading the page. ERROR:" + err);
			};
		}
	}
	catch (e) {
		console.error("Service Worker failed to register:", e)
	}
}

async function serviceWorkerRegister() {
	if (window.crossOriginIsolated) return;
	if (!window.isSecureContext) {
		console.log("Service Worker not registered, a secure context is required.");
		return;
	}
	// Register the service worker and reload the page to transfer control to the serviceworker.
	if ("serviceWorker" in navigator)
		await doRegister();
	else
		console.log("Service worker is not supported in this browser");
}

if (typeof window === 'undefined') // If the script is running in a Service Worker context
	serviceWorkerInit()
else // If the script is running in the browser context
	serviceWorkerRegister();
