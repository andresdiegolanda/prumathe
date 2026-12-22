public class Equal {
  public static void main(String[] args) {
    StringBuilder a = new StringBuilder("Dune");
    StringBuilder b = new StringBuilder("Dune");
    System.out.println(a.equals(b));
    System.out.println(a.toString().equals(b.toString()));
    System.out.println(a.compareTo(b));
  }
}
