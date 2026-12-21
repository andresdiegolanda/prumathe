public class Literals {
  public static void main(String[] args) {
    String a = "lab";
    String b = "lab";
    String c = "la" + "b";
    String part = "la";
    String d = part + "b";
    System.out.println(a == b);
    System.out.println(a == c);
    System.out.println(a == d);
    System.out.println(a.equals(d));
  }
}
