public class Cells {
  public static void main(String[] args) {
    int[] days = new int[3];
    days[0] = 21;
    Book[] shelf = new Book[2];
    shelf[0] = new Book();
    System.out.println(days.length);
    System.out.println(shelf[1]);
    days[3] = 7;
    System.out.println("end");
  }
}

class Book {
  int pages;
}
