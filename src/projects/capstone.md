---
title: Real Time Hand Tracking Utilizing Neural Networks and Graphical Processing Units
shortTitle: Real Time Hand Tracking
year: 2024
stack:
  - PyTorch
  - Computer Vision
context: University of Washington Tacoma Capstone
category: engineering
featured: true
summary: A comparison of traditional object detection and MediaPipe hand-landmark neural networks for real-time ASL hand tracking on high- and low-end hardware.
source: https://github.com/Logan-M-51/Capstone
pdf: paper.pdf
---
This capstone project compared two machine-learning approaches to real-time hand tracking for the 26 letters of the American Sign Language (ASL) alphabet. Both methods were trained and evaluated on a high-end desktop and a memory-constrained Jetson Orin Nano to see how accuracy and runtime performance change across hardware platforms.

### Approach

- **Traditional object detection:** a convolutional neural network trained on a custom dataset of 320×240 ASL hand images.
- **MediaPipe hand landmarks:** a neural network trained on point-cloud images generated from Google's MediaPipe hand landmarks, removing much of the background variation present in the image dataset.

Both models used an 80/20 training and test split, with softmax used to produce confidence scores for each prediction.

### Results

The landmark method was more accurate than the traditional object detector in every test condition reported:

- Desktop (NVIDIA 2080 Ti), 1 ft from camera: **96%** landmark vs. **88%** traditional.
- Desktop, 1.5 ft from camera: **81%** landmark vs. **78%** traditional.
- Jetson Orin Nano, 1 ft from camera: **93%** landmark.
- Jetson Orin Nano, 1.5 ft from camera: **85%** landmark vs. **79%** traditional.

The landmark approach also used less memory. Its images averaged about 9.3 KB compared with 17.6 KB for the traditional dataset, and the traditional test could not complete on the Jetson Orin Nano without exhausting system memory.

### Takeaways

Overall, the landmark method was both more accurate and more performant, particularly on hardware with limited memory. Limitations and future directions noted in the paper include the use of static ASL signs only, reduced accuracy at greater distances, and MediaPipe's reliance on CPU processing. Future work could explore dynamic gestures, GPU-accelerated landmark tracking, and alternative camera inputs such as infrared imaging.
