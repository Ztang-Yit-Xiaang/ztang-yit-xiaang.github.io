# Video script for the Fall 2026 Virtual Symposium

Target length: about five minutes at a normal speaking pace. The symposium asks for four to six minutes.
Read only the paragraphs. The lines that start with "Show" tell you where to point or zoom on the poster.

## 1. Opening, about 30 seconds

Show: the whole poster, then the title.

Hello, my name is Yit Xiaang Ztang. I am a computer science student at the University of Minnesota, and I work with Professor Ju Sun. My project is called Torch-OSQP. It is a translation of a solver named OSQP from the C language into PyTorch. The short version of my result is in the subtitle. Agreement, accuracy, and speed are three separate questions, and I had to answer each one on its own.

## 2. Background, about 50 seconds

Show: column 1, the Objective box and the loop diagram.

Professor Sun's group develops PyGRANSO, a package that solves optimization problems with constraints. These problems appear in machine learning, for example when a model has to stay inside safety limits. At every step, PyGRANSO has to solve a smaller problem called a quadratic program. That means finding the minimum of a quadratic function while respecting linear constraints. PyGRANSO gives this job to OSQP, a well known open source solver written in C.

The difficulty is that PyGRANSO lives in PyTorch and can keep its data on a GPU, while OSQP runs on the ordinary processor. So at every step the data travels from one device to the other and back. I translated OSQP into PyTorch so that everything can stay in one place.

## 3. The question, about 40 seconds

Show: column 1, Challenges and "A strict standard".

My first translation ran, and its answers looked reasonable. But reasonable answers are not evidence. So the real question of this project became: what does it take to trust a translated solver?

With Professor Sun I chose a strict standard. The translation has to follow the C source line by line, and its results in double precision have to be identical to the C results in every binary digit. With this standard there is no debate about how close is close enough. Any difference points to a specific line.

## 4. Agreement, about 55 seconds

Show: column 2, the architecture diagram, then column 3, the agreement table.

Under this standard, my first translation failed. It stopped with the same status after the same number of iterations as C, but the digits were never identical.

I traced the difference to one place. Inside every iteration, OSQP solves a system of linear equations. It does this with its own sparse factorization and its own way of ordering the equations. My first version used a general dense routine instead. I replaced it with a line by line translation of the routines that OSQP itself uses.

After that change, on the ordinary processor, the translation reproduces the C results exactly in every comparison. On the GPU it matches in most cases. The cases that still differ are the ones that replace the problem matrices between two solves, and those are still open.

## 5. Accuracy, about 45 seconds

Show: column 3, the bar chart of the accuracy case study.

The strict standard also gave me a result I did not expect. Here is one very small system of equations that is numerically easy. The C program and my translation agree in every digit, and both are wrong by about seventeen percent. When I solve the same equations in a different order, the error goes down to rounding level.

This is one constructed example, and it does not say how often this happens. But it shows that matching a reference only proves the translation is faithful. Whether the answer is correct needs its own test.

## 6. Speed, about 45 seconds

Show: column 4, the three bars under "Where the GPU helps".

The last question is speed. I compared the translation on one GPU against the C solver on one processor core. For a problem made of thousands of independent blocks, where the structure is reused from one solve to the next, the translation needs about forty percent of the time of C. If I count the preparation for a new structure, the same problem takes about four times as long as C. And for a problem whose operations must run one after another, the translation is about fifteen times slower.

So the GPU helps for one family of problems, and I think it is important to show the other two bars as well.

## 7. Closing, about 35 seconds

Show: column 4, "Limits and next experiments", then the whole poster.

There are clear limits. These timings describe the solver on its own. I have not yet measured the complete PyGRANSO package with the translation inside it, and that is the measurement that matters most to its users. I also want to resolve the remaining GPU differences and compare with the GPU version written by the OSQP authors.

What I take from this project is a habit. Before I report a number, I ask what it is measured against. Thank you to Professor Sun for his guidance, and thank you for watching.
