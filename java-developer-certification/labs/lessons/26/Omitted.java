import java.util.TreeSet;

public class Omitted {
  public static void main(String[] args) {
    var names = new TreeSet<String>();
    for (Class<?> one : Item.class.getPermittedSubclasses()) names.add(one.getSimpleName());
    System.out.println(names);
  }
}

sealed interface Item {}

record Book(String title) implements Item {}

final class Map implements Item {}

sealed interface Digital extends Item {}

record Disc(int minutes) implements Digital {}
