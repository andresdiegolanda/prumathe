public class ReturnedLost {
  public static void main(String[] args) {
    System.out.println(days());
  }
  static int days() {
    int days = 21;
    try {
      throw new RuntimeException("late");
    } finally {
      days = 0;
      return days;
    }
  }
}
