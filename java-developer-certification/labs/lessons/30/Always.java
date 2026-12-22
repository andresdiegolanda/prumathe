public class Always {
  public static void main(String[] args) {
    for (int i = 0; i < 4; i++) {
      try {
        if (i == 1) continue;
        if (i == 3) break;
        System.out.println("lend " + i);
      } finally {
        System.out.println("finally " + i);
      }
    }
    System.out.println(leave());
  }

  static String leave() {
    try {
      return "left";
    } finally {
      System.out.println("finally, before leaving");
    }
  }
}
