public class Parse {
  public static void main(String[] args) {
    int plain = Integer.parseInt("40");
    Integer boxed = Integer.valueOf("40");
    System.out.println(plain + boxed);
  }
}
