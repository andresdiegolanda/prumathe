public class Main {
  public static void main(String[] args) {
    var b = new StringBuilder("Dune");
    b.insert(4, "s");
    b.delete(3, 20);
    b.deleteCharAt(3);
    b.replace(1, 9, "ay");
    System.out.println(b);
  }
}
