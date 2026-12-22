public class Lazy {
  public static void main(String[] args) {
    Rules none = null;
    System.out.println(Rules.MAX);
    System.out.println("now days");
    System.out.println(Rules.days);
    System.out.println(Rules.days);
  }
}

class Rules {
  static final int MAX = 3;
  static int days = 14;

  static { System.out.println("Rules is initialized"); }
}
