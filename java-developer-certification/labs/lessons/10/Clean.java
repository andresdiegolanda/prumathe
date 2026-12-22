public class Clean {
  public static void main(String[] args) {
    String raw = "  Dune  ";
    System.out.println("[" + raw.strip() + "]");
    System.out.println(raw.isBlank() + " " + "   ".isBlank());
    System.out.println(raw.strip().replace('D', 'J').toLowerCase());
    System.out.println(String.join("-", "a", "b", "c") + " " + "ab".repeat(2));
  }
}
