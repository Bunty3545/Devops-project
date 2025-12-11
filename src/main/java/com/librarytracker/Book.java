package com.librarytracker;

public class Book {
    private String title;
    private String author;
    private int year;
    private float price;
    private int serialNumber;

    public Book(String title, String author, int year, float price, int serialNumber) {
        this.title = title;
        this.author = author;
        this.year = year;
        this.price = price;
        this.serialNumber = serialNumber;
    }

    public void display() {
        System.out.println("Title: " + title);
        System.out.println("Author: " + author);
        System.out.println("Year: " + year);
        System.out.println("Price: " + price);
        System.out.println("Serial Number: " + serialNumber);
        System.out.println("----------------------");
    }

    public boolean matchTitle(String query) {
        return title.contains(query);
    }

    public boolean matchAuthor(String query) {
        return author.contains(query);
    }

    public boolean matchYear(int query) {
        return year == query;
    }

    public boolean matchPrice(float query) {
        return price == query;
    }

    public boolean matchSerialNumber(int query) {
        return serialNumber == query;
    }
}
