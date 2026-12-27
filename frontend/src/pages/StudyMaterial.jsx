
import { useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  ChevronDown,
  ChevronUp,
  Brain,
  Download,
  FileText,
  GraduationCap,
  Lightbulb,
  CheckCircle,
  BookMarked,
  Library,
} from "lucide-react";

import "./StudyMaterial.css";

/* =========================================
   CLASSHUB - COMPLETE STUDY MATERIAL
========================================= */

const subjects = [
  {
    name: "Artificial Intelligence",
    code: "AI",
    icon: "🧠",
    color: "#8065e8",
    units: [
      {
        title: "Unit 1 – Introduction to Artificial Intelligence",
        topics: [
          {
            title: "1. Introduction to AI",
            content: `Artificial Intelligence (AI) is a branch of computer science that develops machines and computer programs capable of performing tasks that normally require human intelligence.

Definition:
AI is the ability of a computer system to imitate intelligent human behaviour such as learning, reasoning, problem-solving and decision-making.

Examples:
1. ChatGPT – Generates answers from user instructions.
2. Google Assistant – Understands voice commands.
3. Google Maps – Suggests routes.
4. Face Recognition – Identifies faces.
5. Recommendation Systems – Suggests products and movies.

Characteristics of AI:
• Learning from data.
• Reasoning and problem-solving.
• Understanding language.
• Recognizing patterns.
• Decision-making.

Applications:
Healthcare, education, banking, agriculture, transportation and entertainment.

Advantages:
• Automates repetitive tasks.
• Processes large amounts of information.
• Helps improve decision-making.
• Can operate continuously.

Limitations:
• Development can be expensive.
• Depends on data quality.
• Can make incorrect predictions.
• Requires human supervision.`
          },
          {
            title: "2. History and Development of AI",
            content: `Artificial Intelligence developed through several important stages.

Important milestones:

1950 – Alan Turing discussed machine intelligence and proposed the Turing Test.

1956 – The term Artificial Intelligence was introduced at the Dartmouth Conference.

1960s – Early AI programs were developed for logical reasoning and problem-solving.

1980s – Expert systems became popular in industries.

1997 – IBM Deep Blue defeated chess champion Garry Kasparov.

2010s – Machine learning and deep learning developed rapidly.

2020s – Generative AI systems became widely used.

Turing Test:
The Turing Test was proposed by Alan Turing. It evaluates whether a machine can communicate in a way that is difficult to distinguish from a human.

Importance:
AI has developed from rule-based programs into systems capable of learning patterns, understanding language and generating content.`
          },
          {
            title: "3. Types of Artificial Intelligence",
            content: `AI can be classified according to its capabilities.

1. Narrow AI:
Designed to perform a particular task.

Examples:
• Voice assistants.
• Face recognition.
• Recommendation systems.
• Spam filters.

2. General AI:
A theoretical form of AI that would be able to perform a wide variety of intellectual tasks like humans. It has not yet been achieved.

3. Super AI:
A hypothetical form of AI that would exceed human intelligence in many areas.

Classification based on functionality:

1. Reactive Machines:
Respond to current inputs without using memories of past experiences.

2. Limited Memory:
Use past information to make decisions.

3. Theory of Mind:
A proposed AI capability involving understanding emotions, beliefs and intentions.

4. Self-Aware AI:
A hypothetical AI system with self-awareness.

Note:
General AI, Super AI, Theory of Mind and Self-Aware AI are theoretical concepts rather than established everyday technologies.`
          },
          {
            title: "4. Intelligent Agents",
            content: `An intelligent agent is a system that observes its environment and takes actions to achieve a goal.

An agent receives information through sensors and performs actions through actuators.

Components:

1. Sensors:
Collect information from the environment.

2. Actuators:
Perform actions in the environment.

3. Agent Program:
Processes information and decides what action to take.

4. Environment:
The surroundings in which an agent operates.

Example – Self-driving car:

Sensors:
Cameras and other sensors collect information.

Agent:
The computer system processes the information.

Actuators:
Steering and braking systems perform actions.

Environment:
Roads, vehicles and traffic signals.

Characteristics:
• Autonomy.
• Reactivity.
• Goal-oriented behaviour.
• Learning.
• Interaction with the environment.

PEAS:
PEAS stands for Performance measure, Environment, Actuators and Sensors. It describes an agent's task environment.`
          },
          {
            title: "5. Types of Intelligent Agents",
            content: `There are five commonly discussed types of intelligent agents.

1. Simple Reflex Agent:
Acts using condition-action rules based on the current situation.

Example: A thermostat switches heating on when temperature is low.

2. Model-Based Reflex Agent:
Maintains an internal model of the environment to handle situations that cannot be understood from current input alone.

3. Goal-Based Agent:
Chooses actions based on a particular goal.

Example: A navigation system finding a route to a destination.

4. Utility-Based Agent:
Selects actions using a utility function that measures how desirable an outcome is.

5. Learning Agent:
Improves performance using experience and feedback.

Example: An email spam filter that learns from examples.

Difference:
Simple reflex agents use current conditions, while learning agents improve their behaviour through experience.`
          }
        ],
        questions: [
          "Define Artificial Intelligence and explain its applications.",
          "Explain the history and development of AI.",
          "Describe the different types of AI.",
          "What is an intelligent agent? Explain its components.",
          "Explain PEAS with an example.",
          "Explain the five types of intelligent agents."
        ]
      },
      {
        title: "Unit 2 – Problem Solving and Search Techniques",
        topics: [
          {
            title: "1. Problem Solving in AI",
            content: `Problem solving is an important application of Artificial Intelligence.

An AI problem can be represented using:

1. Initial State:
The starting position of the problem.

2. Goal State:
The desired final condition.

3. Actions:
The operations that can be performed.

4. Transition Model:
Describes the result of performing an action.

5. Path Cost:
The total cost of reaching the goal.

Example:
In a route-finding problem, the initial state is the starting city and the goal state is the destination city.

The AI system searches for a suitable route.`
          },
          {
            title: "2. Uninformed Search",
            content: `Uninformed search techniques do not use additional knowledge about how close a state is to the goal.

Important methods:

1. Breadth First Search (BFS):
Explores nodes level by level.

Advantages:
• Finds the shortest path when all step costs are equal.
• Complete under standard finite branching assumptions.

Limitations:
• Requires considerable memory.

2. Depth First Search (DFS):
Explores one branch deeply before returning to another branch.

Advantages:
• Uses less memory in many implementations.

Limitations:
• May not find the shortest solution.
• Can follow an infinite branch without suitable safeguards.

3. Uniform Cost Search:
Expands the node with the lowest path cost.

It is useful when different actions have different costs.`
          },
          {
            title: "3. Informed Search",
            content: `Informed search uses additional knowledge called a heuristic to guide the search.

Heuristic:
A heuristic is an estimate of the cost or distance from the current state to the goal.

1. Greedy Best First Search:
Selects the node that appears closest to the goal according to the heuristic.

2. A* Search:
Uses both the cost already travelled and the estimated remaining cost.

Formula:
f(n) = g(n) + h(n)

Where:
g(n) = Cost from starting state to current node.
h(n) = Estimated cost from current node to goal.
f(n) = Estimated total path cost.

A* can find an optimal solution when suitable conditions, such as an admissible heuristic, are satisfied.`
          },
          {
            title: "4. Hill Climbing Algorithm",
            content: `Hill Climbing is a local search technique.

It repeatedly moves from the current state to a neighbouring state that appears better according to an evaluation function.

Steps:
1. Start with an initial state.
2. Evaluate the current state.
3. Generate neighbouring states.
4. Select a better neighbour.
5. Continue until no improvement is available or the goal is reached.

Problems:
• Local Maximum.
• Plateau.
• Ridge.

Advantages:
• Simple to implement.
• Uses relatively little memory.

Limitations:
• May get stuck at a local optimum.
• Does not always find the global optimum.`
          },
          {
            title: "5. Search Algorithm Comparison",
            content: `BFS:
• Searches level by level.
• Can find shortest paths when all steps have equal cost.
• Requires more memory.

DFS:
• Searches deeply along a branch.
• Usually requires less memory.
• Does not guarantee shortest paths.

Uniform Cost Search:
• Expands lowest-cost paths.
• Useful when step costs differ.

Greedy Best First Search:
• Uses heuristic information.
• Often reaches promising states quickly.
• Not generally optimal.

A* Search:
• Uses path cost and heuristic.
• Can be optimal with suitable heuristic conditions.

Applications:
Route finding, puzzles, robotics, game playing and planning.`
          }
        ],
        questions: [
          "Explain problem formulation in AI.",
          "Explain Breadth First Search with an example.",
          "Differentiate BFS and DFS.",
          "Explain Uniform Cost Search.",
          "What is heuristic search?",
          "Explain the A* algorithm and its formula.",
          "Describe Hill Climbing and its limitations."
        ]
      },
      {
        title: "Unit 3 – Knowledge Representation and Reasoning",
        topics: [
          {
            title: "1. Knowledge Representation",
            content: `Knowledge Representation (KR) is the method of storing information about the real world in a form that an AI system can use for reasoning and decision-making.

Types:

1. Logical Representation:
Uses formal logic to represent facts.

2. Semantic Networks:
Represent knowledge using nodes and relationships.

3. Frames:
Organize information into structured groups of attributes and values.

4. Production Rules:
Represent knowledge using IF–THEN rules.

Example:
IF temperature is high
THEN switch on the fan.

Importance:
• Organizes knowledge.
• Supports reasoning.
• Helps solve problems.
• Makes information understandable to AI systems.`
          },
          {
            title: "2. Propositional Logic",
            content: `Propositional Logic represents statements that are either TRUE or FALSE.

Example:
P = It is raining.
Q = The road is wet.

Logical operators:

AND (∧):
True only when both statements are true.

OR (∨):
True when at least one statement is true.

NOT (¬):
Reverses the truth value.

IMPLICATION (→):
Represents if P then Q.

BICONDITIONAL (↔):
True when both statements have the same truth value.

Example:
P ∧ Q means it is raining AND the road is wet.

Applications:
Knowledge representation, automated reasoning and theorem proving.`
          },
          {
            title: "3. Predicate Logic",
            content: `Predicate Logic is used to represent objects, properties and relationships.

It is more expressive than propositional logic.

Important elements:

1. Predicates:
Describe properties or relationships.

2. Variables:
Represent objects.

3. Constants:
Represent specific objects.

4. Quantifiers:
Specify how many objects satisfy a statement.

Universal Quantifier (∀):
Means for all.

Existential Quantifier (∃):
Means there exists at least one.

Example:
∀x Human(x) → Mortal(x)

Meaning:
All humans are mortal.

Example:
∃x Student(x)

Meaning:
At least one student exists.`
          },
          {
            title: "4. Semantic Networks and Frames",
            content: `Semantic Network:
A graphical representation of knowledge using nodes and links.

Nodes represent:
Objects, concepts or entities.

Links represent:
Relationships between concepts.

Example:
Dog → is a → Animal.

Advantages:
• Easy to understand visually.
• Represents relationships clearly.
• Supports inheritance.

Frames:
Frames represent knowledge using structured records called slots.

Example:

Frame: Student

Name: Jeevan
Department: Computer Science
Year: Second Year
Section: B

Advantages:
• Organizes related information.
• Supports default values.
• Useful for representing objects and situations.`
          },
          {
            title: "5. Reasoning in AI",
            content: `Reasoning is the process of using available knowledge to draw conclusions.

Important types:

1. Deductive Reasoning:
Moves from general rules to specific conclusions.

Example:
All humans are mortal.
Ravi is human.
Therefore Ravi is mortal.

2. Inductive Reasoning:
Uses specific observations to form general conclusions.

Example:
Several observed metals expand when heated, suggesting a general pattern.

3. Abductive Reasoning:
Finds a possible explanation for an observation.

Example:
The ground is wet. Rain may be one possible explanation.

Applications:
Expert systems, diagnosis, planning and decision support.`
          }
        ],
        questions: [
          "Define Knowledge Representation and explain its methods.",
          "Explain Propositional Logic and its operators.",
          "Explain Predicate Logic with examples.",
          "Describe Semantic Networks and Frames.",
          "Differentiate deductive and inductive reasoning.",
          "Explain different types of reasoning in AI."
        ]
      },
      {
        title: "Unit 4 – Machine Learning Fundamentals",
        topics: [
          {
            title: "1. Introduction to Machine Learning",
            content: `Machine Learning (ML) is a subfield of AI that allows computers to learn patterns from data and improve performance without being explicitly programmed for every individual case.

Examples:
• Email spam detection.
• Movie recommendations.
• Weather prediction.
• Image classification.

Basic process:
1. Collect data.
2. Prepare data.
3. Select an algorithm.
4. Train the model.
5. Test the model.
6. Evaluate performance.

Important terms:
Dataset – Collection of data.
Feature – Input variable.
Label – Target output.
Model – Learned representation used for predictions.
Training – Learning from data.`
          },
          {
            title: "2. Supervised Learning",
            content: `Supervised learning trains a model using labelled examples.

Each training example contains input data and its correct output.

Types:

1. Classification:
Predicts a category.

Examples:
• Spam or not spam.
• Disease category.
• Pass or fail.

2. Regression:
Predicts a numerical value.

Examples:
• House price prediction.
• Temperature prediction.
• Sales forecasting.

Common algorithms:
• Linear Regression.
• Logistic Regression.
• Decision Trees.
• Support Vector Machines.
• K-Nearest Neighbours.

Advantage:
The model learns using known correct examples.

Limitation:
Requires labelled training data.`
          },
          {
            title: "3. Unsupervised Learning",
            content: `Unsupervised learning uses data without labelled output values.

The model tries to discover patterns and structures.

Main methods:

1. Clustering:
Groups similar data points.

Example:
Grouping customers according to shopping behaviour.

2. Association:
Identifies relationships between items.

Example:
Customers who purchase bread may also purchase butter.

3. Dimensionality Reduction:
Reduces the number of features while preserving important information.

Examples of algorithms:
• K-Means.
• Hierarchical Clustering.
• Principal Component Analysis.

Applications:
Customer segmentation, pattern discovery and data exploration.`
          },
          {
            title: "4. Reinforcement Learning",
            content: `Reinforcement Learning is a machine learning method in which an agent learns by interacting with an environment.

The agent receives rewards or penalties based on its actions.

Important terms:

Agent:
The learner or decision-maker.

Environment:
The world in which the agent operates.

State:
The current situation.

Action:
A choice made by the agent.

Reward:
Feedback received after an action.

Policy:
A strategy used to choose actions.

Example:
A game-playing agent tries different moves and learns which actions produce higher rewards.

Applications:
Robotics, game playing, resource management and control systems.`
          },
          {
            title: "5. Model Evaluation",
            content: `Model evaluation measures how well a machine learning model performs.

Important classification terms:

True Positive:
Correctly predicted positive case.

True Negative:
Correctly predicted negative case.

False Positive:
Incorrectly predicted positive case.

False Negative:
Incorrectly predicted negative case.

Metrics:

Accuracy:
(TP + TN) / (TP + TN + FP + FN)

Precision:
TP / (TP + FP)

Recall:
TP / (TP + FN)

F1 Score:
2 × (Precision × Recall) / (Precision + Recall)

Overfitting:
A model learns training data too closely and performs poorly on new data.

Underfitting:
A model is too simple to learn important patterns.

Good evaluation uses data that was not used for training.`
          }
        ],
        questions: [
          "Define Machine Learning and explain its process.",
          "Explain supervised learning with examples.",
          "Differentiate classification and regression.",
          "Explain unsupervised learning and clustering.",
          "Describe Reinforcement Learning.",
          "Explain accuracy, precision, recall and F1 score.",
          "What are overfitting and underfitting?"
        ]
      },
      {
        title: "Unit 5 – Applications and Future of AI",
        topics: [
          {
            title: "1. AI in Healthcare",
            content: `AI is used to support healthcare professionals in analyzing information and improving services.

Applications:
• Medical image analysis.
• Patient monitoring.
• Medical research.
• Appointment scheduling.
• Health data analysis.

Example:
An AI system can help identify patterns in medical images for review by qualified professionals.

Benefits:
• Supports early identification of possible problems.
• Helps analyze large datasets.
• Supports research.

Limitations:
AI outputs need professional review, and patient privacy must be protected.`
          },
          {
            title: "2. AI in Education and Business",
            content: `AI in Education:

1. Personalized learning.
2. Intelligent tutoring systems.
3. Automatic feedback.
4. Language learning support.
5. Learning analytics.

AI in Business:

1. Customer support chatbots.
2. Sales forecasting.
3. Fraud detection.
4. Recommendation systems.
5. Business process automation.

Example:
An online learning platform may recommend practice material based on a learner's progress.

Benefits:
• Better analysis.
• Improved efficiency.
• Personalized services.

Challenges:
• Data privacy.
• Accuracy.
• Fairness.
• Human supervision.`
          },
          {
            title: "3. Natural Language Processing",
            content: `Natural Language Processing (NLP) is a field of AI that enables computers to process and understand human language.

Applications:
• Chatbots.
• Language translation.
• Speech recognition.
• Sentiment analysis.
• Text summarization.

Important tasks:

1. Tokenization:
Breaking text into smaller units.

2. Text Classification:
Assigning categories to text.

3. Named Entity Recognition:
Identifying names, places and organizations.

4. Machine Translation:
Converting text from one language to another.

Example:
A translation system converts an English sentence into another language.`
          },
          {
            title: "4. Computer Vision and Robotics",
            content: `Computer Vision enables computers to interpret information from images and videos.

Applications:
• Object detection.
• Face recognition.
• Medical image analysis.
• Quality inspection.
• Traffic monitoring.

Robotics:
Robotics combines mechanical engineering, electronics and computing to build machines that perform physical tasks.

AI in Robotics:
• Navigation.
• Object recognition.
• Planning.
• Learning from experience.

Example:
A warehouse robot identifies objects and moves them to selected locations.

Benefits:
• Supports repetitive tasks.
• Improves precision in suitable applications.
• Can work in hazardous environments.

Limitations:
Robots require maintenance, suitable sensors and safe supervision.`
          },
          {
            title: "5. Ethics and Future of AI",
            content: `AI Ethics refers to principles that guide the responsible development and use of AI systems.

Important ethical issues:

1. Privacy:
Personal information must be protected.

2. Bias:
Biased training data can produce unfair results.

3. Transparency:
People should understand important decisions made by AI.

4. Accountability:
Responsibility for AI system outcomes must be clear.

5. Safety:
AI systems should be tested and monitored.

Future of AI:
AI may continue to support healthcare, education, science, agriculture and industry.

Responsible AI should be fair, transparent, secure and designed with human well-being in mind.`
          }
        ],
        questions: [
          "Explain applications of AI in healthcare.",
          "Describe AI applications in education and business.",
          "Define NLP and explain its applications.",
          "Explain Computer Vision.",
          "What is Robotics? Explain AI in Robotics.",
          "Discuss ethical issues in Artificial Intelligence."
        ]
      }
    ]
  },

  {
    name: "Introduction to Data Science",
    code: "IDS",
    icon: "📊",
    color: "#159c91",
    units: [
      {
        title: "Unit 1 – Introduction to Data Science",
        topics: [
          {
            title: "1. Introduction to Data Science",
            content: `Data Science is an interdisciplinary field that uses statistics, programming, scientific methods and domain knowledge to extract useful information from data.

Definition:
Data Science is the process of collecting, processing, analyzing and interpreting data to discover useful patterns and support decisions.

Examples:
• Netflix recommends movies.
• Banks detect suspicious transactions.
• Hospitals analyze patient information.
• Online stores recommend products.

Importance:
1. Supports better decisions.
2. Identifies trends.
3. Helps predict future outcomes.
4. Improves business performance.

Applications:
Healthcare, education, banking, agriculture, transportation and marketing.`
          },
          {
            title: "2. Types of Data",
            content: `Data is a collection of facts, observations and information.

1. Structured Data:
Organized in rows and columns.

Examples:
• Excel spreadsheets.
• Student databases.
• Employee records.

2. Unstructured Data:
Does not follow a fixed tabular structure.

Examples:
• Images.
• Videos.
• Audio.
• Social media posts.

3. Semi-Structured Data:
Contains organizational labels but does not follow a strict table format.

Examples:
• JSON files.
• XML documents.
• Emails.

Qualitative Data:
Describes categories or qualities.

Example: Colour and city.

Quantitative Data:
Represents numerical values.

Example: Marks and age.

Quantitative data may be discrete or continuous.`
          },
          {
            title: "3. Data Science Life Cycle",
            content: `The Data Science Life Cycle is a sequence of activities used to solve problems using data.

Steps:

1. Problem Understanding:
Identify the problem and objectives.

2. Data Collection:
Gather information from suitable sources.

3. Data Cleaning:
Correct missing, duplicate and incorrect values.

4. Data Exploration:
Study data using statistics and visualization.

5. Data Analysis:
Apply analytical techniques.

6. Model Building:
Develop a model to identify patterns or make predictions.

7. Evaluation:
Check the reliability and performance of the solution.

8. Deployment:
Make the solution available for practical use.

9. Monitoring:
Observe performance and update when necessary.

Example:
A college collects student marks to study performance patterns and identify areas where students may need academic support.`
          },
          {
            title: "4. Data Collection",
            content: `Data Collection is the process of gathering information for analysis.

Primary Data:
Collected directly for a particular purpose.

Methods:
• Surveys.
• Interviews.
• Questionnaires.
• Experiments.
• Observations.

Secondary Data:
Already collected by another person or organization.

Sources:
• Books.
• Research papers.
• Government reports.
• Websites.
• Existing databases.

Advantages of Primary Data:
• Specific to research.
• Can be collected according to requirements.

Limitations:
• Time-consuming.
• Can be expensive.

Advantages of Secondary Data:
• Saves time.
• Often easier to obtain.

Limitations:
• May be outdated.
• May not match the research requirement.`
          },
          {
            title: "5. Data Preprocessing",
            content: `Data preprocessing prepares raw data before analysis or machine learning.

Main techniques:

1. Data Cleaning:
Correcting missing, incorrect and duplicate values.

2. Data Integration:
Combining data from different sources.

3. Data Transformation:
Changing data into a suitable format.

4. Data Reduction:
Reducing data size while retaining useful information.

5. Data Normalization:
Scaling numerical values into a common range.

Example:
A student dataset contains missing marks and duplicate records. Preprocessing helps identify and handle these issues.

Importance:
• Improves data quality.
• Reduces errors.
• Supports reliable analysis.
• Helps machine learning models.`
          }
        ],
        questions: [
          "Define Data Science and explain its applications.",
          "Explain different types of data.",
          "Describe the Data Science Life Cycle.",
          "Differentiate primary and secondary data.",
          "Explain methods of data collection.",
          "What is data preprocessing? Explain its techniques."
        ]
      },
      {
        title: "Unit 2 – Data Analysis and Statistics",
        topics: [
          {
            title: "1. Introduction to Data Analysis",
            content: `Data Analysis is the process of inspecting, cleaning, transforming and interpreting data to obtain useful information.

Main steps:
1. Define the objective.
2. Collect relevant data.
3. Clean the data.
4. Explore patterns.
5. Apply analytical methods.
6. Interpret results.
7. Communicate findings.

Types:
Descriptive Analysis – What happened?
Diagnostic Analysis – Why did it happen?
Predictive Analysis – What may happen?
Prescriptive Analysis – What action should be taken?

Example:
A college analyzes attendance data to identify patterns in student participation.`
          },
          {
            title: "2. Measures of Central Tendency",
            content: `Central tendency describes a central or typical value in a dataset.

1. Mean:
Mean = Sum of observations / Number of observations.

Example:
10, 20, 30
Mean = 60 / 3 = 20.

2. Median:
The middle value after arranging observations.

Example:
10, 20, 30, 40, 50
Median = 30.

3. Mode:
The most frequently occurring value.

Example:
10, 20, 20, 30
Mode = 20.

Applications:
Mean gives the arithmetic average, median is useful when extreme values exist, and mode identifies the most common value.`
          },
          {
            title: "3. Measures of Dispersion",
            content: `Dispersion describes how spread out the values in a dataset are.

1. Range:
Maximum value - Minimum value.

2. Variance:
Measures average squared deviation from the mean.

Population variance:
σ² = Σ(x - μ)² / N

3. Standard Deviation:
Positive square root of variance.

σ = √σ²

4. Interquartile Range:
IQR = Q3 - Q1.

Importance:
• Measures variability.
• Helps compare datasets.
• Shows consistency.
• Supports statistical interpretation.`
          },
          {
            title: "4. Correlation",
            content: `Correlation measures the direction and strength of association between two variables.

Types:

1. Positive Correlation:
Both variables tend to increase or decrease together.

Example:
Study time and marks may show a positive association.

2. Negative Correlation:
One variable tends to increase when the other decreases.

3. Zero Correlation:
No clear linear association is observed.

Correlation coefficient:
Usually represented by r.

Its value ranges from -1 to +1.

+1 indicates perfect positive linear correlation.
-1 indicates perfect negative linear correlation.
0 indicates no linear correlation.

Important:
Correlation does not necessarily mean causation.`
          },
          {
            title: "5. Data Visualization",
            content: `Data Visualization is the graphical representation of data.

Common charts:

1. Bar Chart:
Compares categories.

2. Line Chart:
Shows changes over time.

3. Pie Chart:
Displays proportions of a whole.

4. Histogram:
Shows the distribution of numerical data.

5. Scatter Plot:
Displays the relationship between two numerical variables.

Advantages:
• Makes patterns easier to identify.
• Communicates findings clearly.
• Helps compare values.
• Supports decision-making.

Example:
A line chart can show monthly attendance trends.`
          }
        ],
        questions: [
          "Define Data Analysis and explain its steps.",
          "Explain descriptive, diagnostic, predictive and prescriptive analysis.",
          "Calculate mean, median and mode.",
          "Explain measures of dispersion.",
          "Define correlation and explain its types.",
          "Explain different types of data visualization."
        ]
      },
      {
        title: "Unit 3 – Python for Data Science",
        topics: [
          {
            title: "1. Introduction to Python",
            content: `Python is a high-level, general-purpose programming language widely used in Data Science.

Features:
• Simple syntax.
• Open-source.
• Large library ecosystem.
• Cross-platform support.
• Supports multiple programming styles.

Applications:
Data analysis, visualization, automation, machine learning and web development.

Example:

name = "Jeevan"
marks = 85

print(name)
print(marks)

Python is popular because it provides libraries that simplify numerical computing and data analysis.`
          },
          {
            title: "2. Python Data Structures",
            content: `Python provides several built-in data structures.

1. List:
An ordered, mutable collection.

Example:
marks = [80, 90, 75]

2. Tuple:
An ordered, immutable collection.

Example:
coordinates = (10, 20)

3. Set:
An unordered collection of unique elements.

Example:
numbers = {1, 2, 3}

4. Dictionary:
Stores key-value pairs.

Example:
student = {"name": "Jeevan", "marks": 85}

Applications:
Data structures help organize, store and process information.`
          },
          {
            title: "3. NumPy",
            content: `NumPy stands for Numerical Python.

It is a Python library used for numerical computing and working with arrays.

Features:
• Multidimensional arrays.
• Mathematical operations.
• Statistical functions.
• Efficient numerical processing.

Example:

import numpy as np

values = np.array([10, 20, 30, 40])

print(np.mean(values))
print(np.max(values))
print(np.min(values))

Output:
25.0
40
10

Applications:
Scientific computing, statistics, data processing and machine learning.`
          },
          {
            title: "4. Pandas",
            content: `Pandas is a Python library used for data manipulation and analysis.

Main structures:

1. Series:
One-dimensional labelled data.

2. DataFrame:
Two-dimensional tabular data with rows and columns.

Example:

import pandas as pd

data = {
    "Name": ["Jeevan", "Asha"],
    "Marks": [85, 90]
}

df = pd.DataFrame(data)

print(df)

Important functions:
head() – Displays first rows.
tail() – Displays last rows.
info() – Shows structure.
describe() – Gives statistical summary.
isnull() – Checks missing values.
dropna() – Removes rows or columns with missing values.

Pandas is useful for cleaning, transforming and analyzing datasets.`
          },
          {
            title: "5. Data Visualization using Python",
            content: `Matplotlib is a Python library used to create graphs and charts.

Common plotting functions:

plot() – Line graph.
bar() – Bar chart.
hist() – Histogram.
scatter() – Scatter plot.
pie() – Pie chart.

Example:

import matplotlib.pyplot as plt

subjects = ["AI", "IDS", "SMDS"]
marks = [85, 90, 80]

plt.bar(subjects, marks)
plt.xlabel("Subjects")
plt.ylabel("Marks")
plt.title("Student Marks")
plt.show()

Visualization helps communicate patterns and comparisons.`
          }
        ],
        questions: [
          "Explain the features and applications of Python.",
          "Differentiate lists, tuples, sets and dictionaries.",
          "What is NumPy? Explain its features.",
          "Explain Pandas Series and DataFrame.",
          "Write important Pandas functions.",
          "Explain data visualization using Matplotlib."
        ]
      },
      {
        title: "Unit 4 – Databases and Big Data",
        topics: [
          {
            title: "1. Introduction to Databases",
            content: `A database is an organized collection of related information that can be stored, accessed and managed.

DBMS:
A Database Management System is software used to create and manage databases.

Examples:
MySQL, PostgreSQL, Oracle and SQLite.

Advantages:
• Organized storage.
• Easy retrieval.
• Reduced duplication.
• Data consistency.
• Access control.

Database operations:
Create, Read, Update and Delete (CRUD).

Example:
A college database stores student names, roll numbers, attendance and marks.`
          },
          {
            title: "2. SQL Basics",
            content: `SQL stands for Structured Query Language.

It is used to communicate with relational databases.

Important commands:

CREATE:
Creates a database object.

INSERT:
Adds records.

SELECT:
Retrieves data.

UPDATE:
Changes existing records.

DELETE:
Removes records.

Example:

SELECT * FROM Students;

This retrieves all columns and rows from the Students table.

WHERE:
Filters records.

Example:

SELECT * FROM Students
WHERE marks > 80;

ORDER BY:
Sorts results.

GROUP BY:
Groups records for aggregate calculations.`
          },
          {
            title: "3. Big Data",
            content: `Big Data refers to extremely large or complex datasets that traditional data-processing methods may struggle to handle efficiently.

The 5 Vs of Big Data:

1. Volume:
Amount of data.

2. Velocity:
Speed at which data is generated and processed.

3. Variety:
Different forms of data.

4. Veracity:
Reliability and quality of data.

5. Value:
Useful information obtained from data.

Examples:
• Social media data.
• Online transactions.
• Sensor information.
• Scientific research data.

Applications:
Healthcare, business, transportation and weather analysis.`
          },
          {
            title: "4. Data Warehousing",
            content: `A Data Warehouse is a centralized repository used to store integrated historical data for reporting and analysis.

Characteristics:

1. Subject-oriented:
Organized around important subjects.

2. Integrated:
Combines information from multiple sources.

3. Time-variant:
Stores historical information.

4. Non-volatile:
Data is generally stable after loading.

ETL Process:

Extract:
Collect data from sources.

Transform:
Clean and convert data.

Load:
Store data in the warehouse.

Applications:
Business intelligence, reporting and trend analysis.`
          },
          {
            title: "5. Introduction to Cloud Computing",
            content: `Cloud Computing provides computing resources such as storage, servers and software over a network, usually the internet.

Service models:

1. IaaS:
Infrastructure as a Service.
Provides computing infrastructure.

2. PaaS:
Platform as a Service.
Provides a platform for application development.

3. SaaS:
Software as a Service.
Provides ready-to-use applications.

Deployment models:

Public Cloud:
Shared cloud infrastructure offered to customers.

Private Cloud:
Infrastructure dedicated to an organization.

Hybrid Cloud:
Combination of public and private cloud environments.

Benefits:
• Flexible resources.
• Access from different locations.
• Reduced need for physical infrastructure.

Challenges:
• Security.
• Privacy.
• Internet dependency.`
          }
        ],
        questions: [
          "Define DBMS and explain its advantages.",
          "Explain important SQL commands with examples.",
          "Describe the 5 Vs of Big Data.",
          "Define Data Warehouse and explain its characteristics.",
          "Explain the ETL process.",
          "Describe cloud computing service models."
        ]
      },
      {
        title: "Unit 5 – Data Science Applications",
        topics: [
          {
            title: "1. Predictive Analytics",
            content: `Predictive Analytics uses historical data, statistical techniques and machine learning to estimate future outcomes.

Steps:
1. Collect historical data.
2. Prepare and clean data.
3. Identify relevant features.
4. Build a predictive model.
5. Evaluate model performance.
6. Use the model for predictions.

Examples:
• Sales forecasting.
• Weather prediction.
• Demand estimation.
• Student performance analysis.

Limitations:
Predictions are estimates and depend on data quality and assumptions.`
          },
          {
            title: "2. Data Science in Healthcare",
            content: `Data Science supports healthcare by analyzing medical and operational information.

Applications:
• Medical research.
• Disease trend analysis.
• Hospital resource planning.
• Medical image analysis.
• Patient monitoring.

Example:
Hospitals can analyze historical admission data to plan staff and resources.

Important concerns:
Patient privacy, data security, accuracy and professional supervision.`
          },
          {
            title: "3. Data Science in Business",
            content: `Businesses use Data Science to understand customers and improve operations.

Applications:
• Customer segmentation.
• Sales forecasting.
• Fraud detection.
• Inventory management.
• Recommendation systems.

Example:
A shopping platform studies customer purchases to identify popular products.

Benefits:
• Better planning.
• Improved customer experience.
• Identification of trends.
• Efficient operations.`
          },
          {
            title: "4. Data Science in Agriculture",
            content: `Data Science helps farmers and agricultural organizations analyze information for better planning.

Applications:
• Crop monitoring.
• Weather analysis.
• Soil data analysis.
• Irrigation planning.
• Crop disease identification.

Example:
Weather and soil information can help farmers make better irrigation decisions.

Benefits:
• Supports resource planning.
• Helps identify crop-related risks.
• Improves agricultural analysis.`
          },
          {
            title: "5. Ethics in Data Science",
            content: `Data Ethics refers to the responsible collection, storage, analysis and use of data.

Important principles:

1. Privacy:
Personal information must be protected.

2. Security:
Data should be protected from unauthorized access.

3. Fairness:
Analysis should avoid unfair discrimination.

4. Transparency:
Data use and analytical methods should be understandable.

5. Accountability:
Organizations should take responsibility for data-related decisions.

6. Consent:
Information should be collected and used appropriately.

Conclusion:
Responsible Data Science combines technical accuracy with privacy, fairness and ethical decision-making.`
          }
        ],
        questions: [
          "What is Predictive Analytics? Explain its steps.",
          "Explain applications of Data Science in healthcare.",
          "Describe Data Science applications in business.",
          "Explain the role of Data Science in agriculture.",
          "What is Data Ethics?",
          "Discuss privacy and security issues in Data Science."
        ]
      }
    ]
  },

  {
    name: "Statistical Methods and Data Science",
    code: "SMDS",
    icon: "📈",
    color: "#e58b35",
    units: [
      {
        title: "Unit 1 – Introduction to Statistics",
        topics: [
          {
            title: "1. Introduction to Statistics",
            content: `Statistics is the branch of mathematics concerned with collecting, organizing, presenting, analyzing and interpreting data.

Importance:
• Supports decision-making.
• Summarizes large datasets.
• Identifies patterns.
• Supports scientific research.
• Helps in forecasting.

Applications:
Education, healthcare, economics, business and government.

Example:
A teacher calculates the average marks of students to understand class performance.`
          },
          {
            title: "2. Types of Statistics",
            content: `Statistics is divided into two major types.

1. Descriptive Statistics:
Summarizes and presents available data.

Methods:
• Mean.
• Median.
• Mode.
• Tables.
• Graphs.
• Standard deviation.

2. Inferential Statistics:
Uses sample information to draw conclusions about a population.

Methods:
• Estimation.
• Hypothesis testing.
• Confidence intervals.
• Regression.

Example:
Studying 100 students to estimate the average marks of all students in a college.`
          },
          {
            title: "3. Measures of Central Tendency",
            content: `Measures of central tendency describe a central value of a dataset.

Mean:
Mean = Sum of observations / Number of observations.

Example:
10, 20, 30, 40, 50.
Mean = 150 / 5 = 30.

Median:
Middle value after arranging data.

Example:
10, 20, 30, 40, 50.
Median = 30.

Mode:
Most frequently occurring value.

Example:
10, 20, 20, 30, 40.
Mode = 20.

Uses:
Mean calculates an average, median identifies the middle value and mode finds the most frequent value.`
          },
          {
            title: "4. Measures of Dispersion",
            content: `Measures of dispersion describe how widely data values are spread.

Range:
Maximum - Minimum.

Variance:
Population variance = Σ(x - μ)² / N.

Standard Deviation:
σ = √σ².

Interquartile Range:
IQR = Q3 - Q1.

Example:
Values: 5, 10, 15, 20, 25.
Range = 25 - 5 = 20.

Importance:
• Measures variability.
• Helps compare datasets.
• Identifies consistency.
• Supports statistical analysis.`
          },
          {
            title: "5. Probability Basics",
            content: `Probability measures the chance that an event will occur.

Formula:
P(A) = Favourable outcomes / Total equally likely outcomes.

Probability ranges from 0 to 1.

0 = Impossible event.
1 = Certain event.

Example:
A fair coin has two outcomes: Head and Tail.

P(Head) = 1/2.

Important terms:

Experiment:
An activity that produces an outcome.

Sample Space:
The set of all possible outcomes.

Event:
A particular outcome or group of outcomes.

Properties:
P(S) = 1.
P(Empty set) = 0.
P(A complement) = 1 - P(A).`
          }
        ],
        questions: [
          "Define Statistics and explain its importance.",
          "Differentiate descriptive and inferential statistics.",
          "Explain Mean, Median and Mode.",
          "Explain measures of dispersion.",
          "Define variance and standard deviation.",
          "What is probability? Explain its properties."
        ]
      },
      {
        title: "Unit 2 – Probability Distributions",
        topics: [
          {
            title: "1. Random Variables",
            content: `A Random Variable is a variable whose value depends on the outcome of a random experiment.

Types:

1. Discrete Random Variable:
Takes countable values.

Example:
Number of heads obtained in three coin tosses.

2. Continuous Random Variable:
Can take any value within a range.

Example:
Height, weight or temperature.

Probability Distribution:
Describes the probabilities associated with possible values of a random variable.

Importance:
Used in probability calculations, statistical modelling and decision-making.`
          },
          {
            title: "2. Binomial Distribution",
            content: `Binomial Distribution describes the number of successes in a fixed number of independent trials.

Conditions:
1. Fixed number of trials.
2. Two possible outcomes per trial.
3. Independent trials.
4. Constant probability of success.

Formula:

P(X = x) = nCx × p^x × (1-p)^(n-x)

Where:
n = Number of trials.
x = Number of successes.
p = Probability of success.

Example:
The number of heads in repeated fair coin tosses can be modelled using a binomial distribution.

Mean = np.
Variance = np(1-p).`
          },
          {
            title: "3. Poisson Distribution",
            content: `Poisson Distribution models the number of events occurring in a fixed interval when events occur at a constant average rate under suitable assumptions.

Formula:

P(X = x) = (e^-λ × λ^x) / x!

Where:
λ = Average number of events.
x = Number of events.
e = Mathematical constant.

Examples:
• Number of calls received per minute.
• Number of arrivals at a service desk.
• Number of defects in a fixed length of material.

Mean = λ.
Variance = λ.

It is useful for modelling counts of relatively rare events under appropriate conditions.`
          },
          {
            title: "4. Normal Distribution",
            content: `Normal Distribution is a continuous probability distribution with a symmetric, bell-shaped curve.

Characteristics:
• Symmetric around the mean.
• Mean, median and mode are equal.
• Total area under the curve is 1.
• Values near the mean are more common.

The Empirical Rule:

Approximately 68% of values lie within one standard deviation of the mean.

Approximately 95% lie within two standard deviations.

Approximately 99.7% lie within three standard deviations.

Applications:
Measurement errors, natural measurements and statistical modelling.`
          },
          {
            title: "5. Exponential Distribution",
            content: `Exponential Distribution is a continuous probability distribution commonly used to model waiting times between events in a Poisson process.

Probability density function:

f(x) = λe^(-λx), for x ≥ 0.

Where:
λ = Rate parameter.
x = Waiting time.

Mean = 1/λ.
Variance = 1/λ².

Applications:
• Waiting time between customer arrivals.
• Time between system failures under suitable assumptions.
• Service and reliability modelling.

The distribution has the memoryless property.`
          }
        ],
        questions: [
          "Define random variables and explain their types.",
          "Explain Binomial Distribution with its formula.",
          "Describe Poisson Distribution and its applications.",
          "Explain the characteristics of Normal Distribution.",
          "What is Exponential Distribution?",
          "Compare Binomial, Poisson and Normal distributions."
        ]
      },
      {
        title: "Unit 3 – Sampling and Estimation",
        topics: [
          {
            title: "1. Population and Sample",
            content: `Population:
The complete group of individuals or observations being studied.

Sample:
A smaller group selected from the population.

Example:
All students in a college form the population. Fifty selected students form a sample.

Parameter:
A numerical measure describing a population.

Statistic:
A numerical measure calculated from a sample.

Importance of Sampling:
• Saves time.
• Reduces research cost.
• Makes large studies manageable.

A good sample should represent the population as accurately as possible.`
          },
          {
            title: "2. Sampling Methods",
            content: `Sampling methods are techniques used to select observations from a population.

Probability Sampling:

1. Simple Random Sampling:
Every population member has an equal chance of selection.

2. Systematic Sampling:
Selects members at regular intervals after a starting point.

3. Stratified Sampling:
Divides a population into groups and samples from each group.

4. Cluster Sampling:
Divides the population into clusters and selects clusters for study.

Non-Probability Sampling:

1. Convenience Sampling:
Selects easily available participants.

2. Judgment Sampling:
Uses researcher judgement.

3. Quota Sampling:
Selects participants to satisfy specified group quotas.

Choice depends on research objectives and available resources.`
          },
          {
            title: "3. Sampling Distribution",
            content: `A Sampling Distribution is the probability distribution of a statistic calculated from repeated samples of the same size.

Example:
Repeatedly selecting samples of students and calculating the mean marks produces a distribution of sample means.

Standard Error:
Measures the variability of a sample statistic across samples.

For the sample mean:
SE = σ / √n

Where:
σ = Population standard deviation.
n = Sample size.

Larger samples generally produce smaller standard errors when other conditions remain the same.`
          },
          {
            title: "4. Estimation",
            content: `Estimation uses sample information to estimate unknown population parameters.

Types:

1. Point Estimation:
Uses a single value as an estimate.

Example:
The sample mean is used to estimate the population mean.

2. Interval Estimation:
Provides a range of plausible values for a population parameter.

Confidence Interval:
A range constructed using a method that has a specified long-run coverage level.

Important terms:
• Confidence level.
• Margin of error.
• Standard error.
• Sample size.

Estimates are affected by sample quality and sampling variability.`
          },
          {
            title: "5. Central Limit Theorem",
            content: `The Central Limit Theorem is an important result in statistics.

It states that under suitable conditions, the distribution of sample means becomes approximately normal as the sample size increases, even if the original population distribution is not normal.

Importance:
• Supports statistical inference.
• Helps construct confidence intervals.
• Supports hypothesis testing.
• Explains why normal approximations are useful.

The quality of the approximation depends on sample size and the population distribution.

It is important to use independent and appropriately sampled observations.`
          }
        ],
        questions: [
          "Define population and sample.",
          "Explain probability and non-probability sampling methods.",
          "What is a sampling distribution?",
          "Define standard error.",
          "Explain point and interval estimation.",
          "State and explain the Central Limit Theorem."
        ]
      },
      {
        title: "Unit 4 – Hypothesis Testing",
        topics: [
          {
            title: "1. Introduction to Hypothesis Testing",
            content: `Hypothesis Testing is a statistical method used to evaluate a claim about a population using sample data.

Important terms:

Null Hypothesis (H0):
The default claim being tested.

Alternative Hypothesis (H1):
The competing claim.

Significance Level (α):
The threshold used to control the probability of a Type I error.

Test Statistic:
A value calculated from sample data.

P-value:
The probability, assuming the null hypothesis is true, of obtaining a result at least as extreme as the observed result.

Decision:
Compare the p-value with the significance level.`
          },
          {
            title: "2. Types of Errors",
            content: `Two important errors can occur in hypothesis testing.

Type I Error:
Rejecting a true null hypothesis.

Probability:
α, under the test's assumptions.

Type II Error:
Failing to reject a false null hypothesis.

Probability:
β.

Power:
Probability of correctly rejecting a false null hypothesis.

Power = 1 - β.

A test may have a trade-off between Type I error and Type II error.

Researchers should choose an appropriate significance level before analyzing results.`
          },
          {
            title: "3. Z-Test",
            content: `A Z-test is a statistical test that uses the standard normal distribution.

For a population mean when the population standard deviation is known:

Z = (x̄ - μ0) / (σ / √n)

Where:
x̄ = Sample mean.
μ0 = Hypothesized population mean.
σ = Population standard deviation.
n = Sample size.

Applications:
Testing claims about means or proportions under suitable assumptions.

A Z-test is appropriate only when its required assumptions are reasonably satisfied.`
          },
          {
            title: "4. T-Test",
            content: `A t-test is used to test hypotheses about means when the population standard deviation is unknown.

Types:

1. One-Sample t-Test:
Compares a sample mean with a specified population value.

2. Independent Samples t-Test:
Compares means of two independent groups.

3. Paired t-Test:
Compares measurements taken from the same subjects or matched pairs.

One-sample formula:

t = (x̄ - μ0) / (s / √n)

Where:
s = Sample standard deviation.

Applications:
Comparing student marks, experimental results and measurements.

Assumptions depend on the specific t-test used.`
          },
          {
            title: "5. Chi-Square Test",
            content: `The Chi-Square Test is used with categorical data to examine differences between observed and expected frequencies or associations between categorical variables.

Formula:

χ² = Σ (O - E)² / E

Where:
O = Observed frequency.
E = Expected frequency.

Types:

1. Goodness-of-Fit Test:
Checks whether observed frequencies follow a specified distribution.

2. Test of Independence:
Checks whether two categorical variables are associated.

Applications:
Survey analysis, research and categorical data studies.

The test requires suitable expected frequencies and sampling assumptions.`
          }
        ],
        questions: [
          "Define hypothesis testing and explain its steps.",
          "Differentiate null and alternative hypotheses.",
          "Explain Type I and Type II errors.",
          "Explain Z-test with its formula.",
          "Describe the different types of t-tests.",
          "Explain Chi-Square Test and its applications."
        ]
      },
      {
        title: "Unit 5 – Regression and Correlation",
        topics: [
          {
            title: "1. Correlation Analysis",
            content: `Correlation measures the strength and direction of association between variables.

Types:

Positive Correlation:
Variables tend to move in the same direction.

Negative Correlation:
Variables tend to move in opposite directions.

Zero Linear Correlation:
No linear association is detected.

Pearson Correlation Coefficient:

r = Cov(X,Y) / (σx × σy)

The coefficient ranges from -1 to +1.

+1 = Perfect positive linear correlation.
-1 = Perfect negative linear correlation.
0 = No linear correlation.

Correlation does not establish causation.`
          },
          {
            title: "2. Regression Analysis",
            content: `Regression Analysis models the relationship between a dependent variable and one or more independent variables.

Simple Linear Regression:

Y = a + bX

Where:
Y = Predicted dependent variable.
X = Independent variable.
a = Intercept.
b = Slope.

Example:
Predicting examination marks based on study hours.

Applications:
• Sales forecasting.
• Demand prediction.
• Economic analysis.
• Trend estimation.

Regression can help estimate relationships, but predictions depend on model assumptions and data quality.`
          },
          {
            title: "3. Simple and Multiple Regression",
            content: `Simple Linear Regression:
Uses one independent variable to predict a dependent variable.

Example:
Predicting marks using study hours.

Multiple Linear Regression:
Uses two or more independent variables.

General equation:

Y = a + b1X1 + b2X2 + ... + bnXn

Example:
Predicting house prices using area, location and number of rooms.

Difference:
Simple regression has one predictor.
Multiple regression has multiple predictors.

Applications:
Economics, finance, education and business analytics.`
          },
          {
            title: "4. Time Series Analysis",
            content: `Time Series Analysis studies observations recorded over time.

Examples:
• Monthly sales.
• Daily temperatures.
• Annual population.
• Quarterly revenue.

Main components:

1. Trend:
Long-term upward or downward movement.

2. Seasonal Variation:
Regular patterns that repeat over a fixed period.

3. Cyclical Variation:
Longer-term fluctuations associated with business or economic cycles.

4. Irregular Variation:
Unpredictable changes.

Applications:
Forecasting, planning and trend analysis.`
          },
          {
            title: "5. Applications of Statistical Methods",
            content: `Statistical methods are used in many fields.

Education:
Analyzing marks, attendance and examination performance.

Healthcare:
Analyzing clinical data and health trends.

Business:
Studying customer behaviour and sales.

Economics:
Studying inflation, employment and economic growth.

Agriculture:
Analyzing crop yields and rainfall.

Science:
Testing hypotheses and interpreting experimental results.

Conclusion:
Statistics helps convert collected data into meaningful information for research and decision-making.`
          }
        ],
        questions: [
          "Define correlation and explain its types.",
          "Explain Pearson's correlation coefficient.",
          "What is regression analysis?",
          "Differentiate simple and multiple regression.",
          "Explain the components of time series.",
          "Describe applications of statistical methods."
        ]
      }
    ]
  },

  {
    name: "Digital Logic and Computer Organization",
    code: "DLCO",
    icon: "💻",
    color: "#3288d8",
    units: [
      {
        title: "Unit 1 – Number Systems and Codes",
        topics: [
          {
            title: "1. Introduction to Number Systems",
            content: `A Number System is a method of representing numerical values using a set of symbols and a base.

Important systems:

1. Decimal:
Base 10.
Digits 0 to 9.

2. Binary:
Base 2.
Digits 0 and 1.

3. Octal:
Base 8.
Digits 0 to 7.

4. Hexadecimal:
Base 16.
Digits 0 to 9 and A to F.

Binary is widely used in digital computers because electronic circuits can represent two logical states.`
          },
          {
            title: "2. Number System Conversions",
            content: `Decimal to Binary:
Repeatedly divide the decimal number by 2 and read the remainders from bottom to top.

Example:
Decimal 10 = Binary 1010.

Binary to Decimal:
Multiply each binary digit by its positional power of 2.

Example:
1010 = 1×8 + 0×4 + 1×2 + 0×1 = 10.

Binary to Octal:
Group binary digits into sets of three from the right.

Binary to Hexadecimal:
Group binary digits into sets of four from the right.

Conversions are important in computer arithmetic and digital circuit design.`
          },
          {
            title: "3. Binary Arithmetic",
            content: `Binary arithmetic performs mathematical operations using binary digits.

Binary Addition Rules:

0 + 0 = 0
0 + 1 = 1
1 + 0 = 1
1 + 1 = 10

Binary Subtraction Rules:

0 - 0 = 0
1 - 0 = 1
1 - 1 = 0

Binary Multiplication:

0 × 0 = 0
0 × 1 = 0
1 × 0 = 0
1 × 1 = 1

Example:
Binary 10 + 01 = 11.

Binary arithmetic is used by arithmetic logic units inside computers.`
          },
          {
            title: "4. Complements",
            content: `Complements are used to represent negative numbers and perform subtraction.

1's Complement:
Invert every binary digit.

Example:
1010 becomes 0101.

2's Complement:
Add 1 to the 1's complement.

Example:
1010
1's complement = 0101
2's complement = 0110.

For an n-bit signed two's complement representation, the range is:
-2^(n-1) to 2^(n-1)-1.

Two's complement is widely used for signed integer representation in computers.`
          },
          {
            title: "5. Binary Codes",
            content: `Binary Codes represent information using combinations of binary digits.

Important codes:

1. BCD:
Binary Coded Decimal represents each decimal digit using four bits.

2. Gray Code:
Adjacent values differ in only one bit.

3. ASCII:
A character encoding standard used to represent text.

4. Unicode:
A standard for representing characters from many writing systems.

Applications:
Digital communication, data storage, arithmetic systems and character representation.`
          }
        ],
        questions: [
          "Explain decimal, binary, octal and hexadecimal systems.",
          "Convert decimal numbers into binary.",
          "Explain binary addition and subtraction.",
          "What are 1's and 2's complements?",
          "Explain BCD, Gray Code and ASCII."
        ]
      },
      {
        title: "Unit 2 – Boolean Algebra and Logic Gates",
        topics: [
          {
            title: "1. Boolean Algebra",
            content: `Boolean Algebra is a mathematical system used to represent and simplify logical expressions.

Boolean variables have only two values:
0 = FALSE.
1 = TRUE.

Basic operations:

AND:
A.B

OR:
A+B

NOT:
A'

Important laws:

Identity:
A + 0 = A
A.1 = A

Null:
A + 1 = 1
A.0 = 0

Idempotent:
A + A = A
A.A = A

Complement:
A + A' = 1
A.A' = 0

These laws help simplify digital circuits.`
          },
          {
            title: "2. Basic Logic Gates",
            content: `Logic Gates are electronic circuits that perform logical operations.

1. AND Gate:
Output is 1 only when all inputs are 1.

2. OR Gate:
Output is 1 when at least one input is 1.

3. NOT Gate:
Produces the opposite of the input.

Truth Table for two inputs:

A B | AND | OR
0 0 |  0  | 0
0 1 |  0  | 1
1 0 |  0  | 1
1 1 |  1  | 1

NOT:
A | NOT
0 |  1
1 |  0

Applications:
Computers, calculators, controllers and electronic systems.`
          },
          {
            title: "3. Universal Gates",
            content: `NAND and NOR are called Universal Gates because any Boolean function can be implemented using only NAND gates or only NOR gates.

NAND:
The opposite of AND.

Y = (A.B)'

NOR:
The opposite of OR.

Y = (A+B)'

Applications:
• Digital circuit design.
• Memory circuits.
• Logic implementation.

Universal gates help build complex digital circuits using a single gate type.`
          },
          {
            title: "4. De Morgan's Theorems",
            content: `De Morgan's Theorems are used to simplify Boolean expressions.

First Theorem:

(A.B)' = A' + B'

The complement of AND is equal to the OR of the complements.

Second Theorem:

(A+B)' = A'.B'

The complement of OR is equal to the AND of the complements.

Example:
If A = 1 and B = 0:

(A.B)' = (1×0)' = 1.

A' + B' = 0 + 1 = 1.

Both expressions are equal.

Applications:
Boolean simplification and digital circuit conversion.`
          },
          {
            title: "5. Boolean Expression Simplification",
            content: `Boolean expression simplification reduces the number of operations and gates needed to implement a circuit.

Important laws:

Commutative:
A+B = B+A.

Associative:
(A+B)+C = A+(B+C).

Distributive:
A(B+C) = AB+AC.

Absorption:
A+AB = A.

Example:
A + AB = A(1+B) = A.

Methods:
• Boolean algebra.
• Karnaugh Maps.

Benefits:
• Reduces circuit complexity.
• May reduce hardware cost.
• Can improve circuit performance.`
          }
        ],
        questions: [
          "Define Boolean Algebra and explain its laws.",
          "Explain basic logic gates with truth tables.",
          "Why are NAND and NOR called universal gates?",
          "State and prove De Morgan's Theorems.",
          "Simplify Boolean expressions using Boolean laws."
        ]
      },
      {
        title: "Unit 3 – Combinational Logic Circuits",
        topics: [
          {
            title: "1. Combinational Circuits",
            content: `A Combinational Circuit is a digital circuit whose output depends only on its present inputs.

Characteristics:
• No memory element.
• No feedback required for basic operation.
• Output changes according to input combinations.

Examples:
• Adders.
• Subtractors.
• Multiplexers.
• Demultiplexers.
• Encoders.
• Decoders.

Applications:
Arithmetic operations, data selection and digital control systems.`
          },
          {
            title: "2. Half Adder and Full Adder",
            content: `Half Adder:
Adds two binary bits.

Inputs:
A and B.

Outputs:
Sum and Carry.

Equations:
Sum = A XOR B.
Carry = A AND B.

Full Adder:
Adds three binary bits: A, B and Carry-in.

Equations:
Sum = A XOR B XOR Cin.

Carry-out = AB + ACin + BCin.

Difference:
Half adder has two inputs.
Full adder has three inputs.

Applications:
Arithmetic Logic Units and binary addition circuits.`
          },
          {
            title: "3. Multiplexer",
            content: `A Multiplexer (MUX) is a combinational circuit that selects one of several input signals and forwards it to a single output.

It is also called a data selector.

Example:
A 4-to-1 MUX has four data inputs, two selection lines and one output.

Applications:
• Data selection.
• Communication systems.
• Digital processing.
• Computer architecture.

The number of selection lines for 2^n inputs is n.`
          },
          {
            title: "4. Demultiplexer",
            content: `A Demultiplexer (DEMUX) takes one input and routes it to one of several outputs.

It is also called a data distributor.

Example:
A 1-to-4 DEMUX has:
• One data input.
• Two selection lines.
• Four outputs.

Applications:
• Data distribution.
• Communication systems.
• Digital control.

Difference:
MUX selects one of many inputs.
DEMUX routes one input to one of many outputs.`
          },
          {
            title: "5. Encoders and Decoders",
            content: `Encoder:
An encoder converts an active input into a coded binary output.

Example:
An 8-to-3 encoder has eight inputs and three output bits.

Decoder:
A decoder converts binary input into one of several output lines.

Example:
A 3-to-8 decoder has three input bits and eight output lines.

Applications:
• Memory selection.
• Display systems.
• Digital communication.
• Control circuits.

Priority Encoder:
An encoder that gives priority when multiple inputs are active.`
          }
        ],
        questions: [
          "Define combinational circuits and explain their characteristics.",
          "Explain Half Adder and Full Adder.",
          "Explain Multiplexer with an example.",
          "Differentiate Multiplexer and Demultiplexer.",
          "Explain Encoders and Decoders."
        ]
      },
      {
        title: "Unit 4 – Sequential Circuits",
        topics: [
          {
            title: "1. Sequential Circuits",
            content: `A Sequential Circuit is a digital circuit whose output depends on present inputs and previous states.

Characteristics:
• Contains memory elements.
• May use feedback.
• Can store information.
• Often uses a clock signal.

Examples:
• Flip-flops.
• Registers.
• Counters.

Difference:
Combinational circuits depend on present inputs.
Sequential circuits depend on present inputs and stored state.`
          },
          {
            title: "2. Flip-Flops",
            content: `A Flip-Flop is a basic memory element used to store one binary bit.

Types:

1. SR Flip-Flop:
Set and Reset inputs control the stored state.

2. JK Flip-Flop:
An improved SR flip-flop that supports toggling when both inputs are 1.

3. D Flip-Flop:
Stores the value of the D input when triggered by the clock.

4. T Flip-Flop:
Toggles its output when T = 1 at the active clock event.

Applications:
Memory, registers, counters and digital systems.`
          },
          {
            title: "3. Registers",
            content: `A Register is a group of flip-flops used to store binary information.

An n-bit register generally uses n flip-flops.

Types:

1. Serial-In Serial-Out (SISO).
2. Serial-In Parallel-Out (SIPO).
3. Parallel-In Serial-Out (PISO).
4. Parallel-In Parallel-Out (PIPO).

Shift Registers:
Move stored data left or right when clock pulses are applied.

Applications:
• Temporary data storage.
• Data transfer.
• Serial-to-parallel conversion.
• Parallel-to-serial conversion.`
          },
          {
            title: "4. Counters",
            content: `A Counter is a sequential circuit that moves through a sequence of states in response to clock pulses.

Types:

1. Asynchronous Counter:
Flip-flops are not triggered by a common clock signal.

2. Synchronous Counter:
All flip-flops receive the same clock signal.

3. Up Counter:
Counts in increasing order.

4. Down Counter:
Counts in decreasing order.

5. Mod-N Counter:
Cycles through N distinct states.

Applications:
Digital clocks, event counting and frequency division.`
          },
          {
            title: "5. Memory Elements",
            content: `Memory elements store binary information in digital systems.

Types:

1. RAM:
Random Access Memory.
Usually volatile and used for temporary working storage.

2. ROM:
Read Only Memory.
Non-volatile memory used to store persistent information.

3. Cache:
Small, fast memory that stores frequently used data to reduce access time.

4. Registers:
Very fast storage locations inside the processor.

Memory hierarchy generally includes registers, cache, main memory and secondary storage.

Importance:
Memory stores instructions, data and intermediate results.`
          }
        ],
        questions: [
          "Explain the characteristics of sequential circuits.",
          "What is a flip-flop? Explain its types.",
          "Explain different types of shift registers.",
          "Differentiate synchronous and asynchronous counters.",
          "Explain the memory hierarchy."
        ]
      },
      {
        title: "Unit 5 – Computer Organization",
        topics: [
          {
            title: "1. Basic Computer Organization",
            content: `Computer Organization describes how hardware components are connected and work together.

Main components:

1. Input Unit:
Accepts information from users.

2. Memory Unit:
Stores data and instructions.

3. Arithmetic Logic Unit:
Performs arithmetic and logical operations.

4. Control Unit:
Controls and coordinates computer operations.

5. Output Unit:
Presents processed information.

CPU:
The Central Processing Unit includes major processing components such as the ALU and Control Unit, along with registers.`
          },
          {
            title: "2. Central Processing Unit",
            content: `The CPU is the main processing unit of a computer.

Main components:

ALU:
Performs addition, subtraction and logical operations.

Control Unit:
Coordinates instructions and data movement.

Registers:
Store temporary information needed by the processor.

Instruction Cycle:

1. Fetch:
Retrieve the instruction from memory.

2. Decode:
Understand the instruction.

3. Execute:
Perform the required operation.

4. Store:
Write the result when required.

This process repeats while a program runs.`
          },
          {
            title: "3. Memory Organization",
            content: `Computer memory stores programs, data and results.

Primary Memory:
Directly accessible by the processor.

Examples:
RAM and ROM.

Secondary Memory:
Used for long-term storage.

Examples:
Hard disks, SSDs and optical storage.

Memory hierarchy:

Registers:
Very fast and small.

Cache:
Fast memory near the processor.

Main Memory:
Stores currently running programs and data.

Secondary Storage:
Provides long-term storage.

The hierarchy balances speed, cost and capacity.`
          },
          {
            title: "4. Instruction Formats and Addressing Modes",
            content: `An Instruction is a binary-coded command that tells the processor what operation to perform.

Typical instruction fields:
• Opcode.
• Operand.
• Addressing information.

Opcode:
Specifies the operation.

Operand:
Specifies the data or location involved.

Addressing Modes:

1. Immediate:
Operand value is part of the instruction.

2. Direct:
Instruction contains the address of the operand.

3. Indirect:
Instruction refers to a location containing the operand address.

4. Register:
Operand is located in a processor register.

5. Register Indirect:
A register contains the operand address.

Addressing modes provide flexibility in accessing data.`
          },
          {
            title: "5. Input and Output Organization",
            content: `Input and Output organization manages communication between the computer and external devices.

Input devices:
Keyboard, mouse, scanner and microphone.

Output devices:
Monitor, printer and speakers.

Data transfer methods:

1. Programmed I/O:
CPU manages the transfer by checking device status.

2. Interrupt-Driven I/O:
A device signals the CPU when attention is required.

3. Direct Memory Access (DMA):
Allows data transfer between an I/O device and memory with reduced CPU involvement.

Applications:
Storage devices, printers, keyboards and network interfaces.`
          }
        ],
        questions: [
          "Explain the basic organization of a computer.",
          "Describe the functions of the CPU.",
          "Explain the instruction cycle.",
          "Describe the memory hierarchy.",
          "Explain different addressing modes.",
          "Explain Programmed I/O, Interrupt-Driven I/O and DMA."
        ]
      }
    ]
  },

  {
    name: "Managerial Economics and Financial Analysis",
    code: "MEFA",
    icon: "📊",
    color: "#db6391",
    units: [
      {
        title: "Unit 1 – Introduction to Managerial Economics",
        topics: [
          {
            title: "1. Meaning and Definition of Economics",
            content: `Economics is the study of how individuals and societies use limited resources to satisfy unlimited wants.

Managerial Economics applies economic theories and analytical methods to business decision-making.

Importance:
• Helps business planning.
• Supports pricing decisions.
• Helps allocate resources.
• Supports cost analysis.
• Helps forecast demand.

Example:
A company studies customer demand and production costs before deciding the price of a product.`
          },
          {
            title: "2. Nature and Scope of Managerial Economics",
            content: `Nature:
1. Decision-oriented.
2. Practical in approach.
3. Uses economic theories.
4. Uses quantitative techniques.
5. Focuses on business problems.

Scope:

1. Demand Analysis:
Studies customer demand.

2. Production Analysis:
Studies output and production methods.

3. Cost Analysis:
Studies different costs.

4. Pricing Decisions:
Helps select suitable prices.

5. Profit Management:
Studies revenue and profit.

6. Capital Management:
Supports investment decisions.`
          },
          {
            title: "3. Demand",
            content: `Demand is the quantity of a product that consumers are willing and able to purchase at different prices during a particular period.

Law of Demand:
Other things remaining constant, quantity demanded generally decreases when price increases and increases when price decreases.

Demand Determinants:
• Price of the product.
• Consumer income.
• Preferences.
• Prices of related goods.
• Expectations.
• Number of consumers.

Demand Schedule:
A table showing quantities demanded at different prices.

Demand Curve:
A graphical representation of the relationship between price and quantity demanded.`
          },
          {
            title: "4. Elasticity of Demand",
            content: `Elasticity of Demand measures how responsive quantity demanded is to a change in another factor, usually price.

Price Elasticity:

Ed = Percentage change in quantity demanded / Percentage change in price.

Types:

1. Elastic Demand:
Quantity responds proportionately more than price.

2. Inelastic Demand:
Quantity responds proportionately less than price.

3. Unitary Elastic Demand:
The absolute elasticity equals one.

4. Perfectly Elastic Demand:
An idealized case with extremely high responsiveness.

5. Perfectly Inelastic Demand:
An idealized case where quantity does not respond to price.

Factors:
Availability of substitutes, necessity, time period and proportion of income spent.`
          },
          {
            title: "5. Demand Forecasting",
            content: `Demand Forecasting estimates future demand for a product or service.

Importance:
• Production planning.
• Inventory management.
• Financial planning.
• Workforce planning.
• Marketing decisions.

Methods:

1. Survey Method:
Collects information from customers.

2. Expert Opinion:
Uses expert judgement.

3. Trend Projection:
Uses historical trends.

4. Moving Average:
Uses averages of recent observations.

5. Regression Analysis:
Studies relationships between demand and influencing variables.

A forecast is an estimate and should be reviewed as new information becomes available.`
          }
        ],
        questions: [
          "Define Managerial Economics and explain its importance.",
          "Explain the nature and scope of Managerial Economics.",
          "State and explain the Law of Demand.",
          "Define elasticity of demand and explain its types.",
          "Explain methods of demand forecasting."
        ]
      },
      {
        title: "Unit 2 – Production and Cost Analysis",
        topics: [
          {
            title: "1. Production Function",
            content: `A Production Function describes the relationship between inputs used in production and the maximum output that can be produced with those inputs under given technology.

General form:
Q = f(L, K)

Where:
Q = Output.
L = Labour.
K = Capital.

Factors of Production:
• Land.
• Labour.
• Capital.
• Entrepreneurship.

Importance:
Helps businesses understand input-output relationships and plan production efficiently.`
          },
          {
            title: "2. Law of Variable Proportions",
            content: `The Law of Variable Proportions explains how output changes when one input is varied while other inputs remain fixed.

Three stages:

Stage 1 – Increasing Returns:
Total output increases at an increasing rate initially.

Stage 2 – Diminishing Returns:
Total output continues increasing but at a decreasing rate.

Stage 3 – Negative Returns:
Additional variable input reduces total output.

Example:
Adding workers to a fixed-size workplace may initially increase production, but too many workers can create congestion.`
          },
          {
            title: "3. Cost Concepts",
            content: `Cost refers to the expenditure incurred in producing goods or services.

Important cost types:

Fixed Cost:
Does not change with output in the short run.

Variable Cost:
Changes with output.

Total Cost:
TC = TFC + TVC.

Average Cost:
AC = TC / Q.

Marginal Cost:
MC = Change in Total Cost / Change in Output.

Example:
Rent is generally a fixed cost in the short run, while raw material cost varies with production.`
          },
          {
            title: "4. Economies and Diseconomies of Scale",
            content: `Economies of Scale:
Cost advantages obtained when production increases.

Types:
• Technical economies.
• Purchasing economies.
• Financial economies.
• Managerial economies.

Diseconomies of Scale:
Cost disadvantages that may occur when an organization becomes too large.

Possible causes:
• Communication difficulties.
• Management complexity.
• Coordination problems.

Importance:
Businesses study scale to understand how production size affects average cost.`
          },
          {
            title: "5. Break-Even Analysis",
            content: `Break-Even Analysis identifies the level of sales at which total revenue equals total cost.

At break-even:
Profit = 0.

Contribution per unit:
Selling Price - Variable Cost per unit.

Break-Even Point in Units:

BEP = Fixed Cost / Contribution per unit.

Example:
Fixed Cost = ₹10,000.
Selling Price = ₹100.
Variable Cost = ₹60.

Contribution = ₹40.

BEP = 10,000 / 40 = 250 units.

Applications:
• Profit planning.
• Pricing decisions.
• Cost control.
• Production planning.`
          }
        ],
        questions: [
          "Define Production Function.",
          "Explain the Law of Variable Proportions.",
          "Differentiate fixed and variable costs.",
          "Explain different cost concepts.",
          "What are economies and diseconomies of scale?",
          "Explain Break-Even Analysis with an example."
        ]
      },
      {
        title: "Unit 3 – Market Structures and Pricing",
        topics: [
          {
            title: "1. Market Structure",
            content: `Market Structure describes the characteristics of a market, including the number of sellers, nature of products and level of competition.

Major types:

1. Perfect Competition.
2. Monopoly.
3. Monopolistic Competition.
4. Oligopoly.

Market structure influences pricing, production and competitive strategies.`
          },
          {
            title: "2. Perfect Competition",
            content: `Perfect Competition is an ideal market structure with many buyers and sellers selling homogeneous products.

Characteristics:
• Many buyers and sellers.
• Homogeneous products.
• Free entry and exit.
• Perfect information in the ideal model.
• Firms are price takers.

Example:
Agricultural markets are sometimes used as approximate examples, although actual markets may not satisfy every assumption.

A competitive firm takes the market price as given.`
          },
          {
            title: "3. Monopoly",
            content: `Monopoly is a market structure in which a single seller supplies a product or service without close substitutes.

Characteristics:
• Single seller.
• High entry barriers.
• No close substitutes.
• Some control over price.

Possible causes:
• Legal protection.
• Control of essential resources.
• High infrastructure costs.
• Network effects.

A monopolist's output and price decisions depend on market demand and costs.`
          },
          {
            title: "4. Monopolistic Competition and Oligopoly",
            content: `Monopolistic Competition:
A market structure with many firms selling differentiated products.

Characteristics:
• Many sellers.
• Product differentiation.
• Advertising and branding.
• Relatively easy entry and exit.

Examples:
Restaurants and clothing brands.

Oligopoly:
A market structure dominated by a small number of large firms.

Characteristics:
• Few major sellers.
• Interdependence.
• Strategic decision-making.
• Possible barriers to entry.

Examples:
Some airline and telecommunications markets.`
          },
          {
            title: "5. Pricing Methods",
            content: `Pricing is the process of deciding the amount charged for a product or service.

Important methods:

1. Cost-Plus Pricing:
Adds a markup to production cost.

2. Competition-Based Pricing:
Considers competitors' prices.

3. Value-Based Pricing:
Considers the value customers perceive.

4. Penetration Pricing:
Starts with a relatively low price to attract customers.

5. Price Skimming:
Starts with a high price and may reduce it later.

Factors affecting price:
• Cost.
• Demand.
• Competition.
• Customer preferences.
• Business objectives.`
          }
        ],
        questions: [
          "Define Market Structure and explain its types.",
          "Explain the characteristics of Perfect Competition.",
          "What is Monopoly? Explain its features.",
          "Differentiate monopolistic competition and oligopoly.",
          "Explain different pricing methods."
        ]
      },
      {
        title: "Unit 4 – Financial Accounting",
        topics: [
          {
            title: "1. Introduction to Financial Accounting",
            content: `Financial Accounting records, classifies and summarizes financial transactions to prepare reports for users.

Objectives:
• Maintain financial records.
• Calculate profit or loss.
• Understand financial position.
• Support decision-making.
• Provide information to stakeholders.

Users:
• Owners.
• Investors.
• Creditors.
• Employees.
• Government authorities.

Important statements:
Income Statement, Balance Sheet and Cash Flow Statement.`
          },
          {
            title: "2. Accounting Principles",
            content: `Accounting principles guide the recording and reporting of financial transactions.

Important concepts:

1. Business Entity:
Business transactions are recorded separately from the owner's personal transactions.

2. Going Concern:
Assumes the business will continue operating.

3. Money Measurement:
Records transactions that can be measured in monetary terms.

4. Accounting Period:
Divides business life into reporting periods.

5. Consistency:
Encourages consistent accounting methods.

6. Prudence:
Encourages caution when making accounting estimates.

These principles support reliable financial reporting.`
          },
          {
            title: "3. Journal and Ledger",
            content: `Journal:
The book of original entry in which transactions are recorded chronologically.

A journal entry generally includes:
• Date.
• Account names.
• Debit.
• Credit.
• Explanation.

Ledger:
A collection of accounts where journal entries are classified.

Example:
When cash is received from a customer:
Cash Account is debited.
Customer Account is credited, depending on the transaction.

Journal records transactions first, while ledger organizes them by account.`
          },
          {
            title: "4. Trial Balance",
            content: `A Trial Balance is a statement showing the debit and credit balances of ledger accounts at a particular date.

Purpose:
• Checks arithmetic agreement of ledger balances.
• Supports preparation of financial statements.
• Helps identify certain posting errors.

Rule:
Total Debit Balances = Total Credit Balances.

Limitation:
A balanced trial balance does not prove that every accounting entry is correct. Some errors may remain undetected.`
          },
          {
            title: "5. Financial Statements",
            content: `Financial Statements summarize the financial performance and position of a business.

1. Income Statement:
Shows income, expenses and profit or loss over a period.

2. Balance Sheet:
Shows assets, liabilities and equity at a particular date.

3. Cash Flow Statement:
Shows cash inflows and outflows from operating, investing and financing activities.

Accounting Equation:

Assets = Liabilities + Equity.

These statements help investors, managers and creditors evaluate business performance.`
          }
        ],
        questions: [
          "Define Financial Accounting and explain its objectives.",
          "Explain important accounting principles.",
          "Differentiate Journal and Ledger.",
          "What is a Trial Balance?",
          "Explain the three major financial statements.",
          "State and explain the Accounting Equation."
        ]
      },
      {
        title: "Unit 5 – Financial Analysis",
        topics: [
          {
            title: "1. Financial Statement Analysis",
            content: `Financial Statement Analysis examines financial information to understand the performance and position of an organization.

Objectives:
• Measure profitability.
• Evaluate liquidity.
• Study solvency.
• Understand efficiency.
• Support investment decisions.

Methods:
1. Comparative Statements.
2. Common-Size Statements.
3. Trend Analysis.
4. Ratio Analysis.
5. Cash Flow Analysis.`
          },
          {
            title: "2. Ratio Analysis",
            content: `Ratio Analysis evaluates relationships between financial statement figures.

Liquidity Ratios:
Current Ratio = Current Assets / Current Liabilities.

Quick Ratio:
Quick Assets / Current Liabilities.

Profitability Ratios:
Net Profit Ratio = Net Profit / Revenue × 100.

Return on Investment:
ROI = Return / Investment × 100.

Solvency Ratios:
Debt-Equity Ratio = Total Debt / Shareholders' Equity.

Interpretation depends on industry, accounting methods and business conditions.`
          },
          {
            title: "3. Working Capital Management",
            content: `Working Capital is the difference between current assets and current liabilities.

Formula:
Working Capital = Current Assets - Current Liabilities.

Current Assets:
• Cash.
• Inventory.
• Accounts Receivable.
• Short-term investments.

Current Liabilities:
• Accounts Payable.
• Short-term loans.
• Outstanding expenses.

Importance:
• Supports daily operations.
• Helps manage short-term obligations.
• Supports inventory planning.
• Helps maintain liquidity.`
          },
          {
            title: "4. Cash Flow Analysis",
            content: `Cash Flow Analysis studies the movement of cash into and out of a business.

Three categories:

1. Operating Activities:
Cash generated from normal business operations.

2. Investing Activities:
Cash related to buying or selling long-term assets and investments.

3. Financing Activities:
Cash related to borrowing, repayment and equity transactions.

Importance:
• Evaluates cash availability.
• Helps manage payments.
• Supports financial planning.
• Identifies cash shortages.

Profit and cash flow are not always the same because accounting profit includes non-cash items and timing differences.`
          },
          {
            title: "5. Budgeting and Financial Planning",
            content: `Budgeting is the process of preparing a financial plan for a future period.

Types:

1. Sales Budget:
Estimates future sales.

2. Production Budget:
Plans production requirements.

3. Cash Budget:
Estimates cash receipts and payments.

4. Capital Budget:
Plans long-term investments.

Benefits:
• Controls spending.
• Supports planning.
• Helps coordinate departments.
• Provides performance targets.

Financial planning helps an organization allocate funds and manage future financial needs.`
          }
        ],
        questions: [
          "Define Financial Statement Analysis.",
          "Explain different methods of financial analysis.",
          "Define ratio analysis and explain important ratios.",
          "What is Working Capital? Explain its importance.",
          "Explain the three categories of cash flow.",
          "What is budgeting? Explain its types."
        ]
      }
    ]
  },

  {
    name: "Design Thinking and Innovation",
    code: "DTI",
    icon: "💡",
    color: "#16a477",
    units: [
      {
        title: "Unit 1 – Introduction to Design Thinking",
        topics: [
          {
            title: "1. Meaning of Design Thinking",
            content: `Design Thinking is a human-centred approach to solving problems through understanding users, generating ideas, creating prototypes and testing solutions.

It focuses on understanding real user needs before developing a solution.

Characteristics:
• Human-centred.
• Creative.
• Collaborative.
• Experimental.
• Iterative.

Example:
Students identify problems faced by campus visitors and develop an improved campus navigation solution.

Importance:
Design Thinking encourages practical solutions based on user needs.`
          },
          {
            title: "2. Principles of Design Thinking",
            content: `Important principles:

1. Human-Centred:
Focus on the needs of people.

2. Empathy:
Understand users' experiences.

3. Collaboration:
Work with people from different backgrounds.

4. Experimentation:
Try ideas and learn from results.

5. Iteration:
Improve solutions repeatedly.

6. Action-Oriented:
Convert ideas into practical solutions.

These principles help teams solve complex problems creatively.`
          },
          {
            title: "3. Design Thinking Process",
            content: `The commonly used Design Thinking process has five stages.

1. Empathize:
Understand users and their experiences.

2. Define:
Clearly describe the problem.

3. Ideate:
Generate possible solutions.

4. Prototype:
Create a simple representation of a solution.

5. Test:
Collect feedback and improve the solution.

The process is iterative. Teams may return to earlier stages after learning something new.`
          },
          {
            title: "4. Human-Centred Design",
            content: `Human-Centred Design is an approach that places people's needs, abilities and experiences at the centre of product or service development.

Main activities:
• Observe users.
• Conduct interviews.
• Understand difficulties.
• Identify needs.
• Develop solutions.
• Test with users.

Example:
Designing an accessible website by understanding the needs of users with different abilities.

Benefits:
• Improves usability.
• Supports accessibility.
• Increases user satisfaction.
• Helps solve relevant problems.`
          },
          {
            title: "5. Innovation",
            content: `Innovation means introducing a new or improved product, service, process or idea that creates value.

Types:

1. Product Innovation:
Improving or creating a product.

2. Process Innovation:
Improving how work is performed.

3. Service Innovation:
Developing better services.

4. Business Model Innovation:
Changing how an organization creates and delivers value.

Difference:
Invention means creating something new.
Innovation involves applying an idea to create useful value.

Example:
Introducing a digital attendance system to improve classroom administration.`
          }
        ],
        questions: [
          "Define Design Thinking and explain its characteristics.",
          "Explain the principles of Design Thinking.",
          "Describe the five stages of Design Thinking.",
          "What is Human-Centred Design?",
          "Define Innovation and explain its types.",
          "Differentiate invention and innovation."
        ]
      },
      {
        title: "Unit 2 – Empathy and Problem Definition",
        topics: [
          {
            title: "1. Empathy in Design Thinking",
            content: `Empathy means understanding the feelings, needs, experiences and challenges of other people.

In Design Thinking, empathy helps designers understand problems from the user's point of view.

Methods:
• Interviews.
• Observation.
• Surveys.
• User stories.
• Empathy maps.

Example:
Before designing a student portal, a team interviews students to understand their difficulties accessing class information.

Importance:
Empathy helps avoid assumptions and encourages user-centred solutions.`
          },
          {
            title: "2. User Research",
            content: `User Research is the process of collecting information about users and their needs.

Methods:

1. Interviews:
Direct conversations with users.

2. Surveys:
Collect answers from many people.

3. Observation:
Study how people perform tasks.

4. Focus Groups:
Discuss a topic with a selected group.

5. Contextual Inquiry:
Observe users in their actual environment.

Good research uses clear questions and respects participants' privacy.`
          },
          {
            title: "3. Empathy Mapping",
            content: `An Empathy Map organizes information about a user's experience.

Common sections:

1. Says:
What the user says.

2. Thinks:
What the user may be thinking.

3. Does:
What the user does.

4. Feels:
What the user may be feeling.

Example:
A student using a learning portal:

Says: "I cannot find my notes quickly."

Thinks: "The materials are difficult to organize."

Does: Searches multiple folders.

Feels: Confused.

Empathy maps help teams identify user needs and pain points.`
          },
          {
            title: "4. Problem Identification",
            content: `Problem Identification is the process of discovering the actual issue that needs to be solved.

Steps:
1. Understand the situation.
2. Gather user information.
3. Identify difficulties.
4. Find root causes.
5. Define the main problem.

Tools:
• Five Whys.
• Fishbone Diagram.
• User interviews.
• Observation.

Example:
Instead of saying "Students need a better app", identify the specific problem: students struggle to find updated class materials in different places.`
          },
          {
            title: "5. Point of View Statement",
            content: `A Point of View (POV) Statement clearly describes a user's need and the insight behind it.

Common structure:

[User] needs [Need] because [Insight].

Example:

A college student needs a single organized place to access class notes because materials are currently spread across different sources.

A good POV statement:
• Focuses on the user.
• Describes a real need.
• Includes a useful insight.
• Avoids directly prescribing a solution.

It helps guide the ideation stage.`
          }
        ],
        questions: [
          "Define Empathy in Design Thinking.",
          "Explain different user research methods.",
          "What is an Empathy Map?",
          "Explain problem identification techniques.",
          "What is a Point of View Statement? Give an example."
        ]
      },
      {
        title: "Unit 3 – Ideation Techniques",
        topics: [
          {
            title: "1. Meaning of Ideation",
            content: `Ideation is the process of generating many possible ideas to solve a clearly defined problem.

Objectives:
• Explore different possibilities.
• Encourage creativity.
• Identify innovative solutions.
• Avoid selecting the first idea immediately.

Characteristics:
• Open-minded thinking.
• Collaboration.
• Quantity before selection.
• Building on others' ideas.

Ideation follows the problem definition stage in the Design Thinking process.`
          },
          {
            title: "2. Brainstorming",
            content: `Brainstorming is a group creativity technique used to generate ideas.

Rules:
1. Focus on the problem.
2. Encourage many ideas.
3. Avoid criticism during idea generation.
4. Welcome unusual ideas.
5. Build on existing ideas.

Example:
A team brainstorms ways to improve student participation in classroom activities.

Advantages:
• Encourages creativity.
• Supports teamwork.
• Generates many possible solutions.

Limitations:
• Some participants may dominate.
• Ideas may need further evaluation.`
          },
          {
            title: "3. Mind Mapping",
            content: `Mind Mapping is a visual technique used to organize ideas around a central topic.

Structure:
1. Write the main topic at the centre.
2. Create branches for major ideas.
3. Add smaller branches for details.
4. Connect related concepts.

Example:
Central topic: Student Portal.

Branches:
• Attendance.
• Study Materials.
• Timetable.
• Class Chat.
• Assignments.

Benefits:
• Organizes information.
• Shows relationships.
• Supports creativity.
• Helps in planning.`
          },
          {
            title: "4. SCAMPER Technique",
            content: `SCAMPER is a creative thinking technique used to improve existing ideas.

S – Substitute:
Replace something with another option.

C – Combine:
Join two ideas or features.

A – Adapt:
Modify an idea for a new purpose.

M – Modify:
Change size, shape or other characteristics.

P – Put to Another Use:
Use something in a different way.

E – Eliminate:
Remove unnecessary elements.

R – Reverse or Rearrange:
Change the order or direction.

Example:
A traditional paper attendance process can be improved by using a digital attendance system.`
          },
          {
            title: "5. Idea Selection and Evaluation",
            content: `After generating ideas, teams evaluate and select suitable solutions.

Evaluation criteria:
• User needs.
• Feasibility.
• Cost.
• Time.
• Resources.
• Expected impact.
• Technical requirements.

Methods:

1. Dot Voting:
Participants vote for preferred ideas.

2. Impact-Effort Matrix:
Compares expected benefit with required effort.

3. Decision Matrix:
Scores ideas against selected criteria.

A good idea should address the problem and be practical to develop.`
          }
        ],
        questions: [
          "Define Ideation and explain its importance.",
          "Explain Brainstorming and its rules.",
          "What is Mind Mapping? Explain with an example.",
          "Explain the SCAMPER technique.",
          "Describe different idea evaluation methods."
        ]
      },
      {
        title: "Unit 4 – Prototyping",
        topics: [
          {
            title: "1. Meaning of Prototype",
            content: `A Prototype is an early representation or model of a product, service or idea.

It is created to explore and test a solution before full development.

Types:

1. Low-Fidelity Prototype:
A simple representation such as a paper sketch.

2. High-Fidelity Prototype:
A detailed representation that closely resembles the final product.

Examples:
• Paper sketches.
• Wireframes.
• Clickable app mockups.
• Physical models.

Benefits:
• Helps explain ideas.
• Identifies design problems.
• Collects early feedback.
• Reduces development risk.`
          },
          {
            title: "2. Low-Fidelity Prototyping",
            content: `Low-Fidelity Prototypes are simple and inexpensive representations of a proposed solution.

Examples:
• Paper drawings.
• Basic wireframes.
• Storyboards.
• Cardboard models.

Advantages:
• Quick to create.
• Low cost.
• Easy to modify.
• Encourages early feedback.

Limitations:
• Limited functionality.
• Does not represent final appearance accurately.

Useful during the early design stages.`
          },
          {
            title: "3. High-Fidelity Prototyping",
            content: `High-Fidelity Prototypes closely resemble the final product in appearance or interaction.

Examples:
• Interactive app mockups.
• Detailed website prototypes.
• Working product models.

Advantages:
• Demonstrates realistic interactions.
• Helps users understand the solution.
• Supports detailed testing.

Limitations:
• Requires more time.
• May be expensive.
• Changes can be more difficult.

Tools:
Figma and other interface design tools can be used to create digital prototypes.`
          },
          {
            title: "4. Wireframes and Storyboards",
            content: `Wireframe:
A basic visual layout showing the structure of a website or application.

It focuses on:
• Layout.
• Navigation.
• Content placement.
• User interaction.

Storyboard:
A sequence of illustrations or steps showing how a user experiences a product or service.

Example:
A student opens ClassHub, logs in, selects Study Materials and opens a PDF note.

Benefits:
Both tools help teams communicate ideas before development.`
          },
          {
            title: "5. Prototype Development",
            content: `Prototype Development involves converting a selected idea into a testable model.

Steps:
1. Select an idea.
2. Define important features.
3. Choose suitable materials or tools.
4. Create the model.
5. Review the prototype.
6. Collect feedback.
7. Improve the design.

Example:
A team develops a basic student portal prototype with login, attendance and study materials.

A prototype does not need to be a finished product. Its purpose is to help teams learn and improve.`
          }
        ],
        questions: [
          "Define Prototype and explain its importance.",
          "Differentiate low-fidelity and high-fidelity prototypes.",
          "Explain different prototyping methods.",
          "What is a Wireframe?",
          "Explain Storyboarding with an example.",
          "Describe the steps involved in prototype development."
        ]
      },
      {
        title: "Unit 5 – Testing and Innovation",
        topics: [
          {
            title: "1. User Testing",
            content: `User Testing is the process of observing users interacting with a prototype or product to identify usability problems.

Steps:
1. Define testing objectives.
2. Select suitable participants.
3. Prepare tasks.
4. Observe interactions.
5. Collect feedback.
6. Identify issues.
7. Improve the design.

Example:
Students test a ClassHub interface and provide feedback about navigation and readability.

Benefits:
• Identifies usability problems.
• Improves user experience.
• Reduces design assumptions.`
          },
          {
            title: "2. Feedback and Iteration",
            content: `Feedback is information collected from users about a design or solution.

Iteration means making repeated improvements based on feedback and testing.

Process:
Design → Prototype → Test → Feedback → Improve.

Example:
Students report that the Study Material page is difficult to search. The team adds subject filters and a search feature.

Importance:
• Encourages continuous improvement.
• Helps identify problems early.
• Keeps the solution aligned with user needs.`
          },
          {
            title: "3. Innovation Management",
            content: `Innovation Management is the process of organizing and supporting the development of new or improved ideas.

Activities:
• Identifying opportunities.
• Generating ideas.
• Evaluating concepts.
• Allocating resources.
• Developing solutions.
• Measuring results.

Importance:
• Supports competitiveness.
• Encourages creativity.
• Improves processes.
• Creates business value.`
          },
          {
            title: "4. Entrepreneurship and Innovation",
            content: `Entrepreneurship involves identifying opportunities and organizing resources to create a business or venture.

Innovation supports entrepreneurship by providing new or improved products, services and processes.

Important qualities:
• Creativity.
• Problem-solving.
• Planning.
• Adaptability.
• Leadership.
• Risk awareness.

Example:
A student team identifies a problem in college communication and develops a digital platform to address it.

Entrepreneurship turns ideas into organized activities that create value.`
          },
          {
            title: "5. Social Innovation and Sustainability",
            content: `Social Innovation develops new approaches to address social needs and challenges.

Examples:
• Educational access platforms.
• Community health initiatives.
• Waste management solutions.
• Water conservation systems.

Sustainability:
Sustainability means meeting present needs while considering the ability of future generations to meet their needs.

Important areas:
1. Environmental sustainability.
2. Social sustainability.
3. Economic sustainability.

Good innovation should consider its effects on people, society and the environment.`
          }
        ],
        questions: [
          "Define User Testing and explain its steps.",
          "What is feedback and iteration?",
          "Explain Innovation Management.",
          "Describe the relationship between entrepreneurship and innovation.",
          "Define Social Innovation with examples.",
          "Explain the importance of sustainability."
        ]
      }
    ]
  }
];

/* =========================================
   MAIN STUDY MATERIAL COMPONENT
========================================= */

function StudyMaterial() {
  const [selectedSubject, setSelectedSubject] = useState("AI");
  const [search, setSearch] = useState("");
  const [openUnit, setOpenUnit] = useState(0);
  const [openTopic, setOpenTopic] = useState(0);

  const subject = subjects.find(
    (item) => item.code === selectedSubject
  );

  const filteredUnits = useMemo(() => {
    return subject.units.map((unit) => ({
      ...unit,
      topics: unit.topics.filter((topic) =>
        (topic.title + " " + topic.content)
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
      questions: unit.questions.filter((question) =>
        question.toLowerCase().includes(search.toLowerCase())
      ),
    })).filter((unit) =>
      unit.topics.length > 0 || unit.questions.length > 0
    );
  }, [subject, search]);

  const totalTopics = subject.units.reduce(
    (total, unit) => total + unit.topics.length,
    0
  );

  function changeSubject(code) {
    setSelectedSubject(code);
    setSearch("");
    setOpenUnit(0);
    setOpenTopic(0);
  }

  function printNotes() {
    window.print();
  }

  return (
    <div className="study-page">

      {/* PAGE HEADING */}
      <div className="study-heading">
        <div>
          <span className="study-label">
            CLASSHUB LEARNING LIBRARY
          </span>

          <h1>Study Materials 📚</h1>

          <p>
            Learn, explore and prepare for your examinations.
          </p>
        </div>

        <div className="study-heading-icon">
          <GraduationCap size={42} />
        </div>
      </div>

      {/* WELCOME BANNER */}
      <div className="study-welcome">
        <div>
          <h2>Your Digital Library</h2>
          <p>
            All your subject-wise notes in one place.
            Learn at your own pace!
          </p>
        </div>

        <Library size={48} />
      </div>

      {/* SUBJECTS */}
      <h2 className="study-section-title">
        Explore Subjects
      </h2>

      <div className="study-subject-grid">
        {subjects.map((item) => (
          <button
            key={item.code}
            className={`study-subject-card ${
              selectedSubject === item.code ? "active" : ""
            }`}
            onClick={() => changeSubject(item.code)}
            style={{
              "--subject-color": item.color,
            }}
          >
            <span className="study-subject-emoji">
              {item.icon}
            </span>

            <strong>{item.code}</strong>

            <span>{item.name}</span>

            <small>
              {item.units.length} Units • View Notes →
            </small>
          </button>
        ))}
      </div>

      {/* SUBJECT NOTES */}
      <div className="study-notes-heading">
        <div>
          <span className="study-label">
            SUBJECT NOTES
          </span>

          <h2>
            {subject.icon} {subject.name}
          </h2>

          <p>
            Detailed explanations, examples and exam questions.
          </p>
        </div>

        <div className="study-count">
          <FileText size={20} />
          {totalTopics} Topics
        </div>
      </div>

      {/* SEARCH */}
      <div className="study-search">
        <Search size={20} />

        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setOpenUnit(0);
            setOpenTopic(0);
          }}
          placeholder="Search topics, definitions and notes..."
        />
      </div>

      {/* UNIT LIST */}
      {filteredUnits.map((unit, index) => (
        <div
          className="study-unit"
          key={unit.title}
        >
          <button
            className="study-unit-header"
            onClick={() =>
              setOpenUnit(openUnit === index ? -1 : index)
            }
          >
            <span>
              <BookOpen size={21} />
              {unit.title}
            </span>

            {openUnit === index ? (
              <ChevronUp />
            ) : (
              <ChevronDown />
            )}
          </button>

          {openUnit === index && (
            <div className="study-unit-content">

              {/* TOPICS */}
              {unit.topics.map((topic, topicIndex) => (
                <div
                  className="study-topic"
                  key={topic.title}
                >
                  <button
                    className="study-topic-header"
                    onClick={() =>
                      setOpenTopic(
                        openTopic === topicIndex
                          ? -1
                          : topicIndex
                      )
                    }
                  >
                    <span>
                      <FileText size={18} />
                      {topic.title}
                    </span>

                    {openTopic === topicIndex ? (
                      <ChevronUp size={19} />
                    ) : (
                      <ChevronDown size={19} />
                    )}
                  </button>

                  {openTopic === topicIndex && (
                    <div className="study-topic-content">

                      <pre>{topic.content}</pre>

                      <button
                        className="study-print-button"
                        onClick={printNotes}
                      >
                        <Download size={16} />
                        Print / Save as PDF
                      </button>

                    </div>
                  )}
                </div>
              ))}

              {/* IMPORTANT QUESTIONS */}
              {unit.questions.length > 0 && (
                <div className="study-questions">
                  <h3>
                    <Lightbulb size={21} />
                    Important Exam Questions
                  </h3>

                  {unit.questions.map((question, i) => (
                    <p key={i}>
                      <CheckCircle size={16} />
                      {question}
                    </p>
                  ))}
                </div>
              )}

            </div>
          )}
        </div>
      ))}

      {/* EMPTY SEARCH */}
      {filteredUnits.length === 0 && (
        <div className="study-empty">
          <Search size={35} />

          <h3>No matching notes found</h3>

          <p>
            Try searching with another keyword.
          </p>
        </div>
      )}

      {/* FOOTER */}
      <div className="study-footer">
        <Brain size={22} />

        <span>
          Keep learning. Keep growing.
          Your success starts here!
        </span>
      </div>

    </div>
  );
}

export default StudyMaterial;
