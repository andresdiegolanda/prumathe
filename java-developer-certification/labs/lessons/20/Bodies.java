public class Bodies {
  public static void main(String[] args) {
    for (Fee f : Fee.values()) System.out.println(f + " " + f.of(10));
  }
}

enum Fee {
  NONE {
    int of(int days) {
      return 0;
    }
  },
  DAILY {
    int of(int days) {
      return days * 2;
    }
  };

  abstract int of(int days);
}
