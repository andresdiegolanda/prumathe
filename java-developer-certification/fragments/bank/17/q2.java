public class Main {
  public static void main(String[] args) {
    char c = 'a';
    Character w = c;
    show(c);
    show(w);
  }
  static void show(int x) {
    System.out.print("int ");
  }
  static void show(Character x) {
    System.out.print("Character ");
  }
}
