public class ThreeNames {
  String name = "outer";

  public static void main(String[] args) {
    new ThreeNames().new Inside().show("parameter");
  }

  class Inside {
    String name = "inner";

    void show(String name) {
      System.out.println(name);
      System.out.println(this.name);
      System.out.println(ThreeNames.this.name);
    }
  }
}
