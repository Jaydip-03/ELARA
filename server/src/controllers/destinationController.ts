import type { Request, Response } from "express";
import DestinationModel from "../models/Destination.js";
import { createDestinationSchema } from "../validators/destinationValidator.js";

export const getDestinations = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const destinations = await DestinationModel.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: destinations.length,
      data: destinations,
    });
  } catch (error) {
    console.error("Error fetching destinations:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch destinations",
    });
  }
};

export const createDestination = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validationResult = createDestinationSchema.safeParse(req.body);

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.flatten().fieldErrors,
      });

      return;
    }

    const existingDestination = await DestinationModel.findOne({
      slug: validationResult.data.slug,
    });

    if (existingDestination) {
      res.status(409).json({
        success: false,
        message: "A destination with this slug already exists",
      });

      return;
    }

    const destination = await DestinationModel.create(
      validationResult.data
    );

    res.status(201).json({
      success: true,
      message: "Destination created successfully",
      data: destination,
    });
  } catch (error) {
    console.error("Error creating destination:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create destination",
    });
  }
};

export const getDestinationBySlug = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { slug } = req.params;

    const destination = await DestinationModel.findOne({ slug });

    if (!destination) {
      res.status(404).json({
        success: false,
        message: "Destination not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      data: destination,
    });
  } catch (error) {
    console.error("Error fetching destination:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch destination",
    });
  }
};