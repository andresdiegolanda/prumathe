public class Main {
  public static void main(String[] args) {
    System.out.println(Kind.BOOK);
  }
}
enum Kind {
  BOOK, MAP;
  static int count = 5;
  static final int MAX = 3;
  Kind() {
    int a = MAX;
    count++;
  }
  static void more() { count++; }
}
