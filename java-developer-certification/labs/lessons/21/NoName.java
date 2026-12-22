public class NoName {
  public static void main(String[] args) {
    Object o = new Object() {
      Object() {
        System.out.println("born");
      }
    };
  }
}
