public class Main {
  public static void main(String[] args) {
    String a = "Dune\n";
    String b = """
        Dune
        """;
    String c = """
        Dune""";
    String d = c + "\n";
    System.out.println(b.equals(c));
    System.out.println(a == b);
    System.out.println(a.equals(d));
    System.out.println(a == d);
  }
}
