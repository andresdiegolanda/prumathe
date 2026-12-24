public class Main {
  public static void main(String[] args) {
    int n = 0;
    loop:
    for (int i = 0; i < 5; i++) {
      switch (i) {
        case 1: break;
        case 2: continue;
        case 3: break loop;
        default: n += 10;
      }
      n++;
    }
    System.out.println(n);
  }
}
