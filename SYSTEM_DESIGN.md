# System Design Document

## 1. High-Level Architecture
The project consists of two distinct components: a **Java Backend** (Console Application) for core logic execution and a **Frontend Dashboard** (Static Web App) for user interaction and demonstration.

```mermaid
graph TD
    subgraph "Frontend Layer (Browser)"
        UI[User Interface (HTML/CSS)]
        Logic[Business Logic (JavaScript)]
        Storage[(Local Storage)]
        UI -->|Input| Logic
        Logic -->|Persist| Storage
        Logic -->|Update| UI
    end

    subgraph "Backend Layer (JVM)"
        Main[Main Application]
        Lib[Library Module]
        Book[Book Entity]
        Main -->|Uses| Lib
        Lib -->|Manages| Book
    end
```

## 2. UML Class Diagram (Java Backend)
This diagram represents the structure of the Java application, showing the relationships between the main execution class, the library manager, and the book entity.

```mermaid
classDiagram
    class Main {
        +main(String[] args)
    }

    class Library {
        -ArrayList<Book> books
        +Library()
        +addBook(Book book)
        +displayBooks()
        +searchBooks()
    }

    class Book {
        -String title
        -String author
        -int year
        -float price
        -int serialNumber
        +Book(title, author, year, price, serial)
        +display()
        +matchTitle(String query) boolean
        +matchAuthor(String query) boolean
        +matchYear(int query) boolean
        +matchPrice(float query) boolean
        +matchSerialNumber(int query) boolean
    }

    Main --> Library : Instantiates
    Library "1" o-- "*" Book : Contains
```

## 3. Data Flow Diagram (Frontend Operation)
This flow illustrates how data moves when a user adds a new book in the frontend dashboard.

```mermaid
sequenceDiagram
    participant User
    participant Form as HTML Form
    participant JS as Controller (Script.js)
    participant LS as LocalStorage

    User->>Form: Enters Book Details (Title, Author, etc.)
    User->>Form: Clicks "Add Book"
    Form->>JS: Triggers 'submit' event
    JS->>JS: Validate Input
    JS->>JS: Create Book Object
    JS->>LS: Retrieve existing list
    JS->>LS: Save updated list (JSON)
    JS->>User: Update Book List UI
```
