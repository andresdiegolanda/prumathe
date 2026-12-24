public class Main {
  public static void main(String[] args) {
    Kind m = Kind.MAP, b = Kind.BOOK;
    var w = m.compareTo(b) < 0;
    System.out.println(w);
    System.out.println(m.equals("MAP"));
    var y = m.toString().equals("MAP");
    System.out.println(y);
    System.out.println(b.ordinal() == 1);
  }
}
enum Kind {
  MAP, BOOK;
  public String toString() {
    return name().toLowerCase();
  }
}
