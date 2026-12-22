public class Circuit {
  public static void main(String[] args) {
    boolean x = ask("a", false) && ask("b", true);
    boolean y = ask("c", true) || ask("d", false);
    boolean z = ask("e", false) & ask("f", true);
    System.out.println(x + " " + y + " " + z);
  }

  static boolean ask(String name, boolean answer) {
    System.out.println(name);
    return answer;
  }
}
