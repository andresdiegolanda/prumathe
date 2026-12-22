public class Returned {
  public static void main(String[] args) {
    System.out.println(days());
  }
  static int days() {
    int days = 21;
    try {
      return days;
    } finally {
      days = 0;
      System.out.println("bye");
    }
  }
}
