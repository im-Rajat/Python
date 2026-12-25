# OpenCV in 3 Hours

My code from the course: the OpenCV basics in 9 chapters and 3 small projects. Run each script from inside this folder, because the images and XML files are loaded with relative paths.

## Code Files

| File | What it does |
|---|---|
| [chapter1.py](chapter1.py) | Read images, videos and the webcam |
| [chapter2.py](chapter2.py) | Basic functions: grey, blur, Canny edges, dilation, erosion |
| [chapter3.py](chapter3.py) | Resizing and cropping |
| [chapter4.py](chapter4.py) | Shapes and text |
| [chapter5.py](chapter5.py) | Warp perspective (crop a card out of an image) |
| [chapter6.py](chapter6.py) | Joining images (the `stackImages` function) |
| [chapter7.py](chapter7.py) | Color detection with HSV trackbars |
| [chapter8.py](chapter8.py) | Contours and shape detection |
| [chapter9.py](chapter9.py) | Face detection with a Haar cascade |
| [Project1_ColorPicker.py](Project1_ColorPicker.py) | Project 1: find the HSV range of a color with trackbars |
| [Project1_VirtualPaint.py](Project1_VirtualPaint.py) | Project 1: draw in the air with colored objects |
| [Project2_DocumentScanner.py](Project2_DocumentScanner.py) | Project 2: find a document in the camera and flatten it |
| [Project3_NumberPlateDetector.py](Project3_NumberPlateDetector.py) | Project 3: detect number plates in a video with a Haar cascade |

## Other Files

- Images: `1.jpg`, `R.jpg`, `cards.jpg`, `lena.jpg`, `lambo.jpg`, `shapes.jpg`
- Video: `timer.mp4`
- Haar cascades: `haarcascade_frontalface_default.xml`, `haarcascade_russian_plate_number.xml`
- These 3 files (the 2 cascades and `R.jpg`) are also in [020 Face Detection and Recognition](../020-Face-Detection-and-Recognition/README.md). Each folder keeps its own copy so its scripts run from there.
- Project 3 loads `Resources/video12.mp4`, which is not in this repo.

## Sources

- [LEARN OPENCV in 3 HOURS with Python | Including 3xProjects | Computer Vision](https://www.youtube.com/watch?v=WQeoO7MI0Bs&pp=ygUQT1BFTkNWIGluIDNIb3Vycw%3D%3D)
