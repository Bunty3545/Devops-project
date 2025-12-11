package com.librarytracker;

import java.util.ArrayList;
import java.util.Scanner;

public class Library {
    private ArrayList<Book> books;

    public Library() {
        this.books = new ArrayList<>();
    }

    public void addBook(Book book) {
        books.add(book);
        System.out.println("Book added to the library.");
    }

    public void displayBooks() {
        if (books.isEmpty()) {
            System.out.println("Library is empty. No books to display.");
        } else {
            System.out.println("\nBooks in the library:");
            for (Book book : books) {
                book.display();
            }
        }
    }

    public void searchBooks() {
        if (books.isEmpty()) {
            System.out.println("Library is empty. No books to search.");
            return;
        }

        Scanner scanner = new Scanner(System.in);
        String query;
        int choice;

        System.out.println("\nSearch Options:");
        System.out.println("1. Title");
        System.out.println("2. Author");
        System.out.println("3. Year");
        System.out.println("4. Price");
        System.out.println("5. Serial Number");
        System.out.print("Enter your choice (1-5): ");

        if (scanner.hasNextInt()) {
            choice = scanner.nextInt();
            scanner.nextLine(); // Consume newline
        } else {
            System.out.println("Invalid input.");
            return;
        }

        System.out.print("Enter the search query: ");
        query = scanner.nextLine();

        boolean found = false;
        System.out.println("\nMatching books:");

        for (Book book : books) {
            boolean isMatch = false;

            try {
                switch (choice) {
                    case 1:
                        isMatch = book.matchTitle(query);
                        break;
                    case 2:
                        isMatch = book.matchAuthor(query);
                        break;
                    case 3:
                        isMatch = book.matchYear(Integer.parseInt(query));
                        break;
                    case 4:
                        isMatch = book.matchPrice(Float.parseFloat(query));
                        break;
                    case 5:
                        isMatch = book.matchSerialNumber(Integer.parseInt(query));
                        break;
                    default:
                        System.out.println("Invalid choice.");
                        return;
                }
            } catch (NumberFormatException e) {
                // Ignore match if query cannot be parsed for numeric fields
                continue;
            }

            if (isMatch) {
                book.display();
                found = true;
            }
        }

        if (!found) {
            System.out.println("No matching books found.");
        }
    }
}
