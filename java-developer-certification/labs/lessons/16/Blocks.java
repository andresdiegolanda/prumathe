public class Blocks {
  static { System.out.println("static of Blocks"); }

  public static void main(String[] args) {
    System.out.println("main");
    new Shelf();
    new Shelf();
  }
}

class Shelf {
  { System.out.println("block"); }

  static { System.out.println("static one"); }

  Shelf() {
    System.out.println("constructor");
  }

  static { System.out.println("static two"); }
}
