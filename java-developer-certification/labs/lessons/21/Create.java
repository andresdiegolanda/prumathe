public class Create {
  public static void main(String[] args) {
    Shelf a = new Shelf("A");
    Shelf b = new Shelf("B");
    Shelf.Slot one = a.new Slot();
    Shelf.Slot two = b.new Slot();
    a.room = "C";
    System.out.println(one.place() + " " + two.place());
    System.out.println(b.fresh().place());
    System.out.println(new Shelf.Label("red").color);
  }
}

class Shelf {
  String room;
  int made;

  Shelf(String r) {
    room = r;
  }

  Slot fresh() {
    return new Slot();
  }

  class Slot {
    int n = ++made;

    String place() {
      return room + n;
    }
  }

  static class Label {
    String color;

    Label(String c) {
      color = c;
    }
  }
}
