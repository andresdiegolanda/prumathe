public class Days {
  public static void main(String[] args) {
    int type = 2;
    int days = switch (type) {
      case 1 -> 14;
      case 2 -> 7;
    };
  }
}
