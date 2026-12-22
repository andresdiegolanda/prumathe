public class Blocks {
  public static void main(String[] args) {
    String one = """
        Dune
          310
        """;
    String two = """
        Dune
          310""";
    String three = """
        Dune \
        310\s\s
        """;
    System.out.println(one.length() + " " + two.length() + " " + three.length());
    System.out.println(one.replace(" ", ".") + "|");
    System.out.println(two.replace(" ", ".") + "|");
    System.out.println(three.replace(" ", ".") + "|");
  }
}
