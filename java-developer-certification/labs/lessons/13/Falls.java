public class Falls {
  public static void main(String[] args) {
    show(1);
    show(3);
    show(9);
  }

  static void show(int day) {
    System.out.println("day " + day);
    switch (day) {
      case 1:
      case 2:
        System.out.println("  start");
        break;
      default:
        System.out.println("  other");
      case 3:
        System.out.println("  middle");
    }
  }
}
