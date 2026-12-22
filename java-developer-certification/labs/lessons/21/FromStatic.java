public class FromStatic {
  int room = 7;

  class Slot {
    int place() {
      return room;
    }
  }

  static class Label {
    int place() {
      return room;
    }
  }

  public static void main(String[] args) {
    Slot slot = new Slot();
  }
}
