/**
 * 이미지가 배포되어 있는지 확인하고, 브라우저 저장 영역을 구분할 식별자를 만든다.
 * 이미지 내용이 바뀌었는데 예전 변경분을 겹치면 파일 시스템이 손상되므로 수정 시각을 식별자에 포함한다.
 * @returns {Promise<{ available: boolean, diskId: string | null, status: number }>} status 0은 서버에 연결하지 못한 경우
 */
export async function probeDiskImage(profile) {
  const url =
    profile.diskImageType === "github"
      ? `${profile.diskImageUrl}.meta`
      : profile.diskImageUrl;
  try {
    const response = await fetch(url, { method: "HEAD", cache: "no-cache" });
    if (!response.ok)
      return { available: false, diskId: null, status: response.status };
    const name = profile.diskImageUrl.split("/").pop();
    // github 방식은 배포할 때마다 파일 이름이 바뀌므로 이름만으로 구분된다.
    const version =
      profile.diskImageType === "github"
        ? ""
        : (response.headers.get("last-modified") ??
          response.headers.get("etag") ??
          "");
    return {
      available: true,
      diskId: `lab_${name}_${version}`.replace(/\W/g, "_"),
      status: response.status,
    };
  } catch {
    return { available: false, diskId: null, status: 0 };
  }
}
