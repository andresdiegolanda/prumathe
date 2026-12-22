public class Main {
  public static void main(String[] args) {
    int a = 1;
    final int b = 2;
    final int c;
    c = 3;
    switch (args.length) {
      case a: break;
      case b: break;
      case c: break;
      case 2 + 2: break;
    }
    System.out.println("end");
  }
}
