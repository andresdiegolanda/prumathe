public class Main {
  public static void main(String[] args) {
    int type = 1;
    var fee = switch (type) {
      case 1 -> 3;
      case 2 -> 2.5;
      default -> 0;
    };
    System.out.println(fee / 2);
  }
}
