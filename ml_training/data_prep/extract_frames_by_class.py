import argparse
from pathlib import Path

import cv2


def extract_frames_from_video(video_path: Path, output_dir: Path, frame_skip: int) -> int:
    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        print(f"[WARN] Could not open video: {video_path}")
        return 0

    output_dir.mkdir(parents=True, exist_ok=True)
    frame_idx = 0
    saved = 0

    while True:
        ok, frame = cap.read()
        if not ok:
            break

        if frame_idx % frame_skip == 0:
            out_name = f"{video_path.stem}_{saved:06d}.jpg"
            out_path = output_dir / out_name
            cv2.imwrite(str(out_path), frame)
            saved += 1

        frame_idx += 1

    cap.release()
    return saved


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract frames per dance class from video folders.")
    parser.add_argument(
        "--videos-root",
        default=r"C:\Users\sowmi\Desktop\dance_videos",
        help="Root folder containing class subfolders with videos.",
    )
    parser.add_argument(
        "--output-root",
        default=r"C:\Users\sowmi\Desktop\dataset",
        help="Root folder where extracted frames are written per class.",
    )
    parser.add_argument(
        "--frame-skip",
        type=int,
        default=30,
        help="Save one frame every N frames.",
    )
    args = parser.parse_args()

    videos_root = Path(args.videos_root)
    output_root = Path(args.output_root)
    frame_skip = max(1, args.frame_skip)

    if not videos_root.exists():
        raise FileNotFoundError(f"Videos root not found: {videos_root}")

    video_exts = {".mp4", ".mkv", ".webm", ".mov", ".avi"}
    total_saved = 0

    for class_dir in sorted([p for p in videos_root.iterdir() if p.is_dir()]):
        class_name = class_dir.name.lower()
        class_output_dir = output_root / class_name

        class_saved = 0
        video_files = sorted([p for p in class_dir.rglob("*") if p.suffix.lower() in video_exts])

        if not video_files:
            print(f"[INFO] No videos in class folder: {class_dir}")
            continue

        for video_path in video_files:
            saved = extract_frames_from_video(video_path, class_output_dir, frame_skip)
            class_saved += saved
            print(f"[OK] {class_name}: {video_path.name} -> {saved} frames")

        total_saved += class_saved
        print(f"[CLASS DONE] {class_name}: {class_saved} frames")

    print(f"[DONE] Total frames saved: {total_saved}")


if __name__ == "__main__":
    main()
