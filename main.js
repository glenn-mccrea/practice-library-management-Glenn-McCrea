// 1. Step 1: Create a Base Class
// ○
// Define a class LibraryItem to represent shared properties
// (title, id, isAvailable) and methods (e.g., checkOut() and
// returnItem()).
class LibraryItem {
  constructor(title, id, isAvailable) {
    this.title = title;
    this.id = id;
    this.isAvailable = isAvailable;
  }
  checkOut() {
    this.isAvailable = false;
    console.log(`You have checked out ${this.title}`);
  }

  returnItem() {
    this.isAvailable = true;
    console.log(`You have returned ${this.title}. Thank you!`);
  }
}
// 2. Step 2: Extend the Base Class
// ○
// Create child classes Book, DVD, and Magazine that inherit from
// LibraryItem.
// ○
// Add unique properties and methods for each child class:
// ■ Book: Add properties like author and genre.
// ■ DVD: Add properties like director and duration.
// ■ Magazine: Add properties like issueNumber and publisher.
class Book extends LibraryItem {
  constructor(title, id, isAvailable, author, genre) {
    super(title, id, isAvailable);
    this.author = author;
    this.genre = genre;
  }
}
class Dvd extends LibraryItem {
  constructor(title, id, isAvailable, director, duration) {
    super(title, id, isAvailable);
    this.director = director;
    this.duration = duration;
  }
}
class Magazine extends LibraryItem {
  constructor(title, id, isAvailable, issueNumber, publisher) {
    super(title, id, isAvailable);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }
}

// 3. Step 3: Instantiate Objects
// ○
// Create instances of each class and test the shared and unique
// methods.
// 1
const myBook = new Book(
  "Soundtracks",
  123,
  true,
  "Jon Acuff",
  "Personal Development"
);
const myDvd = new Dvd("Harry Potter", 456, true, "M. Night", 120);
const myMagazine = new Magazine("Time", 789, true, 42, "Time, Inc");

// 4. Step 4: Test the Inheritance

myBook.checkOut();
myBook.returnItem();
myDvd.checkOut();
myDvd.returnItem();
myMagazine.checkOut();
myMagazine.returnItem();

// Use inherited methods like checkOut() and returnItem() to
// manage the availability of items.

// Test accessing and displaying unique properties of each child
// class.

// console.log(myBook);

// console.log(myBook.title);

console.log(
  `${myBook.title} by ${myBook.author} is available:${myBook.isAvailable}`
);
