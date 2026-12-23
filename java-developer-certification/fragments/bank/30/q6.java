public class Main {
  public static void main(String[] args) {
    System.out.println(
        open("x") ? "open" : "closed");
  }
  static boolean open(String s) {
    try {
      return Integer.parseInt(s) > 0;
    } finally {
      return false;
    }
  }
}
