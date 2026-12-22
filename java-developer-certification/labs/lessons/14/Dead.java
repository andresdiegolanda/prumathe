public class Dead {
  public static void main(String[] args) {
    while (true) {
      System.out.println("again");
    }
    System.out.println("after the loop");
  }

  static int find() {
    for (int i = 0; i < 3; i++) {
      break;
      System.out.println("after the break");
    }
    return 0;
  }
}
