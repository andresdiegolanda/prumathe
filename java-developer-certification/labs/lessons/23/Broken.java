public class Broken {
  public static void main(String[] args) {
    System.out.println(new Child().days());
  }
}

class Parent {
  public int days() { return 21; }
  int pages() { return 310; }
  int copies() { return 1; }
  static int rooms() { return 3; }
  int floors() { return 2; }
  final int doors() { return 4; }
}

class Child extends Parent {
  int days() { return 7; }
  long pages() { return 500; }
  int copies() throws Exception { return 2; }
  int rooms() { return 5; }
  static int floors() { return 6; }
  int doors() { return 1; }
}
