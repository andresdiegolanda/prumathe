public class SuppressedOld {
  public static void main(String[] args) {
    Shelf a = new Shelf('a');
    try {
      throw new RuntimeException("torn");
    } finally {
      a.close();
    }
  }
}
record Shelf(char name) {
  void close() {
    throw new RuntimeException("stuck");
  }
}
