public class NewT {
  public static void main(String[] args) {
    System.out.println(new Box<int>());
  }
}

class Box<T> {
  T value = new T();
  T[] many = new T[3];
  static T shared;

  boolean holds(Object any) {
    return any instanceof T;
  }
}
