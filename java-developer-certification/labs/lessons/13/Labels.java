public class Labels {
  public static void main(String[] args) {
    int day = 2;
    int limit = 2;
    final int last = 7;
    switch (day) {
      case limit: System.out.println("limit");
      case last: System.out.println("last");
    }
    long key = 2;
    switch (key) {
      case 2: System.out.println("two");
    }
  }
}
