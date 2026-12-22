public class Me {
  final String name = "outer";

  public static void main(String[] args) {
    new Me().show();
  }

  void show() {
    Runnable lambda = () -> System.out.println(this.name);
    Runnable anonymous = new Runnable() {
      final String name = "inner";

      public void run() {
        System.out.println(this.name);
      }
    };
    lambda.run();
    anonymous.run();
  }
}
