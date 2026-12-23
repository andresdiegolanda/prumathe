public class Main {
  public static void main(String[] args) {
    String s = "lent: " + new Book();
    System.out.println(s);
  }
}
class Item {
  int days() { return 21; }
  public String toString() {
    return "for " + days();
  }
}
class Book extends Item {
  int days() { return 7; }
}
