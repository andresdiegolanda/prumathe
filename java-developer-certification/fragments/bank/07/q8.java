public class Main {
  static int count;
  int id = 1;
  public static void main(String[] args) {
    Main m = null;
    m.count++;
    m.show();
    System.out.println(m == null);
    System.out.println(m.id);
  }

  static void show() {
    System.out.println(count);
  }
}
