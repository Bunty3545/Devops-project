package com.librarytracker;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int numBooks = 0;

        System.out.print("Enter the number of books: ");
        if (scanner.hasNextInt()) {
            numBooks = scanner.nextInt();
            scanner.nextLine(); // Consume newline
        } else {
            System.out.println("Invalid input for number of books.");
            return;
        }

        Library library = new Library();

        for (int i = 0; i < numBooks; i++) {
            System.out.println("\nEnter details for Book " + (i + 1) + ":");

            System.out.print("Title: ");
            String title = scanner.nextLine();

            System.out.print("Author: ");
            String author = scanner.nextLine();

            System.out.print("Year: ");
            int year = 0;
            if (scanner.hasNextInt()) {
                year = scanner.nextInt();
            }
            scanner.nextLine(); // Consume newline (or invalid input part but keeping simple)

            System.out.print("Price: ");
            float price = 0;
            if (scanner.hasNextFloat()) {
                price = scanner.nextFloat();
            }
            scanner.nextLine();

            System.out.print("Serial Number: ");
            int serialNumber = 0;
            if (scanner.hasNextInt()) {
                serialNumber = scanner.nextInt();
            }
            scanner.nextLine();

            Book book = new Book(title, author, year, price, serialNumber);
            library.addBook(book);
        }

        library.displayBooks();
        library.searchBooks();

        scanner.close();
    }
}
