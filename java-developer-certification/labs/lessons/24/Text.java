public class Text {
  public static void main(String[] args) {
    System.out.println(new Book());
    System.out.println(new Map());
    System.out.println("Lent: " + new Map());
    Map none = null;
    System.out.println(none);
    System.out.println(none.toString());
  }
}

class Book {
  public int hashCode() {
    return 255;
  }
}

class Map {
  @Override
  public String toString() {
    return "a map";
  }
}
