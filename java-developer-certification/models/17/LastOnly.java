public class LastOnly {
  public static void main(String[] args) {
    int n = 5;
    show(n);
  }
  static void show(int... x) {
    System.out.println("int...");
  }
  static void show(Long x) {
    System.out.println("Long");
  }
}
