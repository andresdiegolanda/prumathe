public class Main {
  public static void main(String[] args) {
    int n = 1;
    int days = switch (n) {
      case 1:
        System.out.print("a ");
      case 2:
        yield 7;
      default:
        yield 0;
    };
    System.out.println(days);
  }
}
