public class Main {
  int fee = 7;
  public static void main(String[] args) {
    ((Main) this).show();
  }
  void show() { System.out.println(fee); }
}
