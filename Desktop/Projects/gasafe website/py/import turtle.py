import turtle

screen = turtle.Screen()
screen.bgcolor("skyblue")
pen = turtle.Turtle()

pen.speed(1)
pen.pensize(2)

def draw_shape(points, color):
    pen.penup()
    pen.goto(points[0])
    pen.fillcolor(color)
    pen.begin_fill()
    for p in points:
        pen.goto(p)
    pen.goto(points[0])
    pen.end_fill()

front = [(-100, -100), (100, -100), (100, 100), (-100, 100)]
offset = (60, 40)
back = [(x + offset[0], y + offset[1]) for x, y in front]
side = [front[1], back[1], back[2], front[2]]

draw_shape(front, "lightgrey")
draw_shape(side, "gainsboro")

peak_front = (0, 180)

roof_front = [front[2], front[3], peak_front]
roof_side = [back[2], back[3]]
roof_top = [peak_front, back[2], front[2]]

for roof_part, color in [(roof_front, "maroon"), (roof_side, "firebrick"), (roof_top, "indianred")]:
    draw_shape(roof_part, color)

draw_shape([(-25, -100), (25, -100), (25, -40), (-25, -40)], "sienna")

window = [(110, 10), (140, 25), (140, 55), (110, 40)]
draw_shape(window, "lightblue")
for i in [(0, 2), (1, 3), (0, 1), (2, 3)]:
    pen.penup()
    pen.goto(window[i[0]])
    pen.pendown()
    pen.goto(window[i[1]])

pen.hideturtle()
turtle.done()
