// Step 1: Base Class Creation
class LibraryItem {
  constructor(title, id) {
    this.title = title;
    this.id = id;
    this.isAvailable = true;
  }

  checkOut() {
    if (this.isAvailable === true) {
      this.isAvailable = false;
      console.log(`${this.title} is now checked out.`);
    } else {
      console.log(`Sorry, ${this.title} is not available right now.`);
    }
  }

  returnItem() {
    if (this.isAvailable === false) {
      this.isAvailable = true;
      console.log(`Thank you for returning ${this.title}.`);
    } else {
      console.log(`${this.title} is already in the library.`);
    }
  }

  displayInfo() {
    console.log(`Item: ${this.title}`);
    console.log(`Library ID: ${this.id}`);
    console.log(`Status: ${this.isAvailable ? 'On Shelf' : 'Checked Out'}`);
  }
}


// Step 2: Child Classes with Inheritance

class Book extends LibraryItem {
  constructor(title, id, author, genre) {
    super(title, id);
    this.author = author;
    this.genre = genre;
  }

  displayInfo() {
    console.log('\n--- Book Details ---');
    super.displayInfo();
    console.log(`Written by: ${this.author}`);
    console.log(`Category: ${this.genre}`);
  }
}


class DVD extends LibraryItem {
  constructor(title, id, director, duration) {
    super(title, id);
    this.director = director;
    this.duration = duration;
  }

  displayInfo() {
    console.log('\n--- DVD Details ---');
    super.displayInfo();
    console.log(`Directed by: ${this.director}`);
    console.log(`Runtime: ${this.duration} min`);
  }
}


class Magazine extends LibraryItem {
  constructor(title, id, issueNumber, publisher) {
    super(title, id);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }

  displayInfo() {
    console.log('\n--- Magazine Details ---');
    super.displayInfo();
    console.log(`Issue: ${this.issueNumber}`);
    console.log(`Published by: ${this.publisher}`);
  }
}

// Step 3: Creating Library Item Instances

console.log('ST. LOUIS PUBLIC LIBRARY SYSTEM');


// Creating Book objects
let mysteryBook = new Book('The Silent Patient', 'LIB-B-101', 'Alex Michaelides', 'Psychological Thriller');
let scifiBook = new Book('Project Hail Mary', 'LIB-B-202', 'Andy Weir', 'Science Fiction');

// Creating DVD objects  
let actionDVD = new DVD('Mad Max: Fury Road', 'LIB-D-301', 'George Miller', 120);
let dramaDVD = new DVD('Parasite', 'LIB-D-402', 'Bong Joon-ho', 132);

// Creating Magazine objects
let techMag = new Magazine('Wired', 'LIB-M-501', 'December 2025', 'Condé Nast');
let foodMag = new Magazine('Bon Appétit', 'LIB-M-602', 'Winter 2025', 'Condé Nast');

// Step 4: Testing Inheritance and Methods

console.log('DISPLAYING LIBRARY CATALOG');
console.log('---------------------------');
mysteryBook.displayInfo();
scifiBook.displayInfo();
actionDVD.displayInfo();
dramaDVD.displayInfo();
techMag.displayInfo();
foodMag.displayInfo();

console.log('CHECKOUT TRANSACTIONS');
console.log('---------------------');
mysteryBook.checkOut();
actionDVD.checkOut();
techMag.checkOut();

console.log('ATTEMPT TO CHECKOUT UNAVAILABLE ITEM');
console.log('--------------------------------------');
mysteryBook.checkOut();

console.log('RETURN TRANSACTIONS');
console.log('-------------------');
mysteryBook.returnItem();
actionDVD.returnItem();

console.log('ATTEMPT TO RETURN ITEM ALREADY ON SHELF');
console.log('----------------------------------------');
scifiBook.returnItem();

console.log('\CURRENT LIBRARY INVENTORY STATUS');
console.log('--------------------------------');
console.log(`${mysteryBook.title}: ${mysteryBook.isAvailable ? 'Available' : 'Unavailable'}`);
console.log(`${scifiBook.title}: ${scifiBook.isAvailable ? 'Available' : 'Unavailable'}`);
console.log(`${actionDVD.title}: ${actionDVD.isAvailable ? 'Available' : 'Unavailable'}`);
console.log(`${dramaDVD.title}: ${dramaDVD.isAvailable ? 'Available' : 'Unavailable'}`);
console.log(`${techMag.title}: ${techMag.isAvailable ? 'Available' : 'Unavailable'}`);
console.log(`${foodMag.title}: ${foodMag.isAvailable ? 'Available' : 'Unavailable'}`);

console.log('ACCESSING UNIQUE PROPERTIES');
console.log('----------------------------');
console.log(`Book genre: ${mysteryBook.genre}`);
console.log(`Book author: ${scifiBook.author}`);
console.log(`DVD director: ${actionDVD.director}`);
console.log(`DVD duration: ${dramaDVD.duration} minutes`);
console.log(`Magazine issue: ${techMag.issueNumber}`);
console.log(`Magazine publisher: ${foodMag.publisher}`);