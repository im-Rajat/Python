# Face Detection and Recognition

Webcam scripts for face detection, face recognition and mask detection, plus the cascades and models they use. Run each script from inside this folder, because the cascades, images and trained files are loaded with relative paths (like `cascades/data/...`).

For how the 3 face detection methods compare (speed and success rate), see [030 AI Module](../030-AI-Module/README.md).

## Code Files

### Camera and video

- [camera-test.py](camera-test.py) - show the webcam in colour and grey
- [res-change.py](res-change.py) - change the camera resolution and rescale the frame
- [record-video.py](record-video.py) - record the webcam to `video.avi` / mp4 (480p, 720p, 1080p, 4k)

### Face detection

- [detect_faces_in_images.py](detect_faces_in_images.py) - Haar cascade on an image (`test.jpg`, not in this repo)
- [face-detection_live.py](face-detection_live.py) - Haar cascade on the webcam
- [face-detection2.py](face-detection2.py) - same, and logs the number of faces to `webcam.log`
- [close_eye_detection_live.py](close_eye_detection_live.py) - face and eyes (cascade that also works with glasses)
- [face_detection_hog.py](face_detection_hog.py) - HOG detector from Dlib
- [face_detection_mtcnn.py](face_detection_mtcnn.py) - MTCNN

### Face recognition

- [faces-train.py](faces-train.py) - train the LBPH recognizer from the photos in `images/` (one folder per person), saves `trainner.yml` and `lables.pickle`
- [faces.py](faces.py) - recognize faces on the webcam with the trained files (no photos of people are in this repo)

### Mask detection

- [mask_detection.py](mask_detection.py) - find the face with a Haar cascade, then a Keras model (`cascades/mask_recog1.h5`) says "Mask" or "No Mask"

### Overlays

- [watermark.py](watermark.py) - put a logo on the video
- [glasses_and_stash.py](glasses_and_stash.py) - glasses and mustache on the face (`images/fun/`)
- [utils.py](utils.py) - helpers used by the two above: `image_resize` and `CFEVideoConf` (video size and type)

## Other Files

- `cascades/data/`: the Haar cascade XML files from OpenCV
- `cascades/third-party/`: eyes and nose cascades
- `cascades/mask_recog1.h5`: the trained mask model
- `images/`: `fun/` (glasses, mustache) and `logo/`
- `trainner.yml`, `lables.pickle`: the trained recognizer and its labels
- `webcam.log`: the log written by `face-detection2.py`
- `requirements_all.txt`: the libraries (pip freeze)

## Sources

- [OpenCV Haar cascades](https://github.com/opencv/opencv/tree/master/data/haarcascades)
