public class Main {
  var count = 3;
  public static void main(String[] args) {
    var n = 2;
    for (var i = 0; i < n; i++) {
      System.out.println(twice(i));
    }
  }
  static int twice(var x) {
    return x * 2;
  }
}
