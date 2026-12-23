public class AlreadyWorkedOut {
  public static void main(String[] args) {
    System.out.println(days());
  }
  static int days() {
    int n = 7;
    try {
      return n;
    } finally {
      n = 21;
    }
  }
}
