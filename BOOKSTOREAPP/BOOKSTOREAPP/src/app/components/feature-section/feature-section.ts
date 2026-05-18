import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-feature-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feature-section.html',
  styleUrls: ['./feature-section.css']
})
export class FeatureSectionComponent {

  categories = [

  {
    type: 'Programming',
    books: [
      'Java Programming',
      'Python Basics',
      'Angular Development',
      'Spring Boot',
      'JavaScript Guide',
      'React JS',
      'Node JS',
      'Data Structures',
      'Algorithms',
      'Machine Learning'
    ]
  },

  {
    type: 'Fiction',
    books: [
      'Harry Potter',
      'The Hobbit',
      'The Alchemist',
      'Game of Thrones',
      'The Great Gatsby',
      'Twilight',
      'The Hunger Games',
      'Sherlock Holmes',
      'The Little Prince',
      'Life of Pi'
    ]
  },

  {
    type: 'Science',
    books: [
      'Physics Fundamentals',
      'Quantum Physics',
      'Chemistry Basics',
      'Biology Today',
      'Astronomy Guide',
      'Environmental Science',
      'Human Anatomy',
      'Rocket Science',
      'Climate Change',
      'Science Encyclopedia'
    ]
  },

  {
    type: 'History',
    books: [
      'Indian History',
      'World History',
      'Ancient Civilizations',
      'World War II',
      'Freedom Fighters',
      'The Roman Empire',
      'The Renaissance',
      'Napoleon Bonaparte',
      'Mahatma Gandhi',
      'Historical Events'
    ]
  },

  {
    type: 'Comics',
    books: [
      'Marvel Comics',
      'DC Comics',
      'Spider Man',
      'Batman',
      'Superman',
      'Naruto',
      'One Piece',
      'Dragon Ball Z',
      'Attack on Titan',
      'Death Note'
    ]
  },

  {
    type: 'Technology',
    books: [
      'Artificial Intelligence',
      'Cloud Computing',
      'Cyber Security',
      'DevOps Fundamentals',
      'Docker & Kubernetes',
      'AWS Cloud',
      'Blockchain Basics',
      'Internet of Things',
      'Software Engineering',
      'Networking Basics'
    ]
  },

  {
    type: 'Self Help',
    books: [
      'Think and Grow Rich',
      'Atomic Habits',
      'The Power of Habit',
      'Rich Dad Poor Dad',
      'The Secret',
      'The 5 AM Club',
      'Ikigai',
      'Deep Work',
      'Mindset',
      'You Can Win'
    ]
  },

  {
    type: 'Biography',
    books: [
      'Wings of Fire',
      'Steve Jobs',
      'Elon Musk',
      'APJ Abdul Kalam',
      'Mahatma Gandhi',
      'Abraham Lincoln',
      'Nelson Mandela',
      'Sachin Tendulkar',
      'Ratan Tata',
      'Swami Vivekananda'
    ]
  },

  {
    type: 'Business',
    books: [
      'Zero to One',
      'The Lean Startup',
      'Blue Ocean Strategy',
      'Start With Why',
      'Good to Great',
      'The Intelligent Investor',
      'Business Analytics',
      'Marketing Management',
      'Finance Basics',
      'Entrepreneurship'
    ]
  },

  {
    type: 'Education',
    books: [
      'Mathematics Guide',
      'English Grammar',
      'General Knowledge',
      'Competitive Exams',
      'Reasoning Ability',
      'Quantitative Aptitude',
      'Spoken English',
      'Interview Preparation',
      'Communication Skills',
      'Logical Thinking'
    ]
  },

  {
    type: 'Kids',
    books: [
      'Panchatantra Stories',
      'Moral Stories',
      'Fairy Tales',
      'Jungle Book',
      'Cinderella',
      'Snow White',
      'Pinocchio',
      'Tom and Jerry',
      'Kids Adventure Stories',
      'Bedtime Stories'
    ]
  }

];

}